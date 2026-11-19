import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { applyWorkshopAction, createWorkshopSeed, type WorkshopAction, type WorkshopState } from "./domain";
import { INITIAL_REPAIR_ORDERS } from "./orders";
import { SEED_FRANCHISES, SEED_OWNERS } from "./domain";

const DB_NAME = "mobfixo-workshop-v1";
let database: Promise<IDBDatabase> | undefined;

function openDatabase() {
  if (!database) {
    database = new Promise<IDBDatabase>((resolve, reject) => {
      if (!globalThis.indexedDB) { reject(new Error("Browser storage is unavailable. Use a regular browser window.")); return; }
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore("workspace");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(new Error("Could not open browser storage. Please allow local storage for this site."));
    }).catch((e) => { database = undefined; throw e; });
  }
  return database;
}

// Reading, checking stock, and writing the new ledger happen inside one IndexedDB transaction.
// This also prevents double approvals and overselling from two tabs in the same browser.
export async function transactWorkshop(action?: WorkshopAction): Promise<WorkshopState> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("workspace", "readwrite");
    const store = tx.objectStore("workspace");
    const get = store.get("state");
    let result: WorkshopState;
    let error: Error | undefined;
    get.onsuccess = () => {
      try {
        const saved = get.result as WorkshopState | undefined;
        // Existing demo databases predate franchises; merge seed stores once, without
        // overwriting any orders, stock, claims or employees already saved.
        const state: WorkshopState = saved
          ? {
              ...saved,
              orders: saved.orders ?? INITIAL_REPAIR_ORDERS,
              owners: Array.isArray(saved.owners) && saved.owners.length ? saved.owners : SEED_OWNERS,
              franchises: Array.isArray(saved.franchises) && saved.franchises.length ? saved.franchises : SEED_FRANCHISES,
            }
          : createWorkshopSeed();
        if (state.version !== 1 || !Array.isArray(state.movements) || !Array.isArray(state.bills)) {
          throw new Error("Saved workshop data is incompatible. Nothing was overwritten.");
        }
        result = action ? applyWorkshopAction(state, action) : state;
        if (action || !saved || !saved.orders || !saved.owners || !saved.franchises) store.put(result, "state");
      } catch (e) { error = e instanceof Error ? e : new Error("Unable to save."); tx.abort(); }
    };
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(error ?? new Error("Save failed. Browser storage may be full. No changes were applied."));
    tx.onerror = () => { error ??= new Error("Could not save locally. Nothing was applied. Check available browser storage."); };
  });
}

type StoreContext = {
  state: WorkshopState | null; loading: boolean; error: string;
  dispatch: (action: WorkshopAction) => Promise<WorkshopState>; reload: () => Promise<void>;
};
const WorkshopContext = createContext<StoreContext | null>(null);

export function WorkshopProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WorkshopState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const channel = useRef<BroadcastChannel | null>(null);
  const reload = useCallback(async () => {
    try { setState(await transactWorkshop()); setError(""); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to load local data."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => {
    void reload();
    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel(DB_NAME);
      channel.current = ch;
      ch.onmessage = () => { void reload(); };
      return () => { ch.close(); channel.current = null; };
    }
  }, [reload]);
  const dispatch = useCallback(async (action: WorkshopAction) => {
    const next = await transactWorkshop(action);
    setState(next);
    channel.current?.postMessage("updated");
    return next;
  }, []);
  return <WorkshopContext.Provider value={{ state, loading, error, dispatch, reload }}>{children}</WorkshopContext.Provider>;
}

export function useWorkshop() {
  const ctx = useContext(WorkshopContext);
  if (!ctx) throw new Error("WorkshopProvider is missing.");
  return ctx;
}