import { useRef, useState, type FormEvent } from "react";
import { Link } from "@/Router";
import { useWorkshop } from "@/lib/workshop/storage";
import {
  today, toPaise, money, lineTotal, stockFor, storeName, displayDate, uid,
  type Attachment, type PartLine, type WorkshopState, type StockRequest,
} from "@/lib/workshop/domain";
import {
  AttachmentView, Empty, Feedback, Field, FileUpload, LocalNote, Modal, SectionHeading,
  StatusBadge, StoreSelect, useOperation, WorkspaceLoading, type WorkspaceProps,
} from "./WorkshopUI";

type DraftLine = { key: string; partId: string; quantity: string; unitPrice: string };
const freshLine = (): DraftLine => ({ key: uid("LINE"), partId: "", quantity: "1", unitPrice: "" });
function readLines(lines: DraftLine[]): PartLine[] {
  return lines.map((l) => ({ partId: l.partId, quantity: Number(l.quantity), unitPaise: toPaise(l.unitPrice) }));
}
function previewTotal(lines: DraftLine[]) {
  try { return money(lineTotal(readLines(lines))); } catch { return "Enter line item amounts"; }
}

function LineEditor({ state, storeId, lines, setLines, selling = false }: {
  state: WorkshopState; storeId: string; lines: DraftLine[]; setLines: (rows: DraftLine[]) => void; selling?: boolean;
}) {
  const change = (key: string, patch: Partial<DraftLine>) => setLines(lines.map((l) => l.key === key ? { ...l, ...patch } : l));
  return <div className="wm-lines">
    {lines.map((line, i) => <div className="wm-line" key={line.key}>
      <Field label={`Part ${i + 1}`} hint={selling && line.partId && storeId ? `${stockFor(state, storeId, line.partId)} units available at this store` : undefined}>
        <select value={line.partId} required onChange={(e) => change(line.key, { partId: e.target.value })}>
          <option value="">Select a part</option>
          {state.parts.map((p) => <option key={p.id} value={p.id}>{p.sku} / {p.brand} {p.model} / {p.name}</option>)}
        </select>
      </Field>
      <Field label={`Quantity ${i + 1}`}><input required type="number" min="1" max="100000" step="1" value={line.quantity} onChange={(e) => change(line.key, { quantity: e.target.value })} /></Field>
      <Field label={`${selling ? "Sale price" : "Unit cost"} ${i + 1} (INR)`}><input required inputMode="decimal" placeholder="0.00" value={line.unitPrice} onChange={(e) => change(line.key, { unitPrice: e.target.value })} /></Field>
      <button type="button" className="wm-close" aria-label={`Remove line ${i + 1}`} disabled={lines.length === 1} onClick={() => setLines(lines.filter((l) => l.key !== line.key))}>&times;</button>
    </div>)}
    <div className="wm-total"><button type="button" className="wm-text-btn" disabled={lines.length >= 30} onClick={() => setLines([...lines, freshLine()])}>+ Add another item</button><strong>{previewTotal(lines)}</strong></div>
  </div>;
}

export function StockRequestForm({ state, dispatch, source = "Franchise", initialStore = "", onCreated, lockStore }: WorkspaceProps & {
  source?: "Franchise" | "Admin"; initialStore?: string; onCreated?: () => void; lockStore?: string;
}) {
  const [storeSel, setStore] = useState(initialStore);
  const store = lockStore ?? storeSel;
  const [requester, setRequester] = useState("");
  const [supplier, setSupplier] = useState("");
  const [billNumber, setBillNumber] = useState("");
  const [billDate, setBillDate] = useState(today());
  const [billTotal, setBillTotal] = useState("");
  const [bill, setBill] = useState<Attachment>();
  const [lines, setLines] = useState<DraftLine[]>(() => [freshLine()]);
  const [consent, setConsent] = useState(false);
  const { busy, notice, run, setNotice } = useOperation();
  async function submit(e: FormEvent) {
    e.preventDefault();
    const next = await run(async () => {
      if (!consent) throw new Error("Confirm these are sample documents and that you want to submit for review.");
      if (!bill) throw new Error("Upload the supplier bill before submitting.");
      return dispatch({ type: "request-stock", value: {
        storeId: store, requestedBy: requester, source, supplier, billNumber, billDate,
        billTotalPaise: toPaise(billTotal), lines: readLines(lines), bill,
      } });
    });
    if (next) {
      setNotice({ tone: "success", text: `Request ${next.requests[0].id} sent for admin verification. Stock has not changed.` });
      setLines([freshLine()]); setBill(undefined); setBillTotal(""); setBillNumber(""); setConsent(false);
      onCreated?.();
    }
  }
  return <form className="wm-form" onSubmit={submit}>
    <h3>Request stock inward</h3>
    <p className="wm-help">Submit the supplier bill and items for this store. An admin must check the bill before any quantity is added.</p>
    <div className="wm-fields">
      {lockStore ? <div className="wm-field"><span>Store</span><strong>{state.franchises.find((f) => f.id === lockStore)?.name}</strong></div> : <StoreSelect value={store} onChange={setStore} />}
      <Field label="Requested by"><input required value={requester} onChange={(e) => setRequester(e.target.value)} placeholder="Employee or franchise contact" maxLength={100} /></Field>
      <Field label="Supplier name"><input required value={supplier} onChange={(e) => setSupplier(e.target.value)} maxLength={120} /></Field>
      <Field label="Supplier bill number"><input required value={billNumber} onChange={(e) => setBillNumber(e.target.value)} maxLength={80} /></Field>
      <Field label="Bill date"><input required type="date" max={today()} value={billDate} onChange={(e) => setBillDate(e.target.value)} /></Field>
      <Field label="Total on bill (INR)" hint="Must match the sum of quantities x unit costs for approval."><input required inputMode="decimal" placeholder="0.00" value={billTotal} onChange={(e) => setBillTotal(e.target.value)} /></Field>
    </div>
    <LineEditor state={state} storeId={store} lines={lines} setLines={setLines} />
    <FileUpload label="Supplier bill" required value={bill} onChange={setBill} />
    <label className="wm-check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />I am using sample files in this demo and want to send this request for bill verification.</label>
    <Feedback notice={notice} />
    <button className="wm-btn" disabled={busy} type="submit">{busy ? "Saving request..." : "Send request to admin"}</button>
    <LocalNote files />
  </form>;
}

function RequestReview({ request, state, dispatch, onClose }: WorkspaceProps & { request: StockRequest; onClose: () => void }) {
  const [verified, setVerified] = useState(false);
  const [note, setNote] = useState("");
  const { busy, notice, run } = useOperation();
  const matches = lineTotal(request.lines) === request.billTotalPaise;
  return <Modal title={`Bill verification / ${request.id}`} onClose={onClose}>
    <div className="wm-actions"><StatusBadge status={request.status} /><span>{storeName(state, request.storeId)}</span></div>
    <dl className="wm-detail-grid">
      <div><dt>Requested by</dt><dd>{request.requestedBy} ({request.source})</dd></div>
      <div><dt>Supplier</dt><dd>{request.supplier}</dd></div>
      <div><dt>Bill number / date</dt><dd>{request.billNumber} / {displayDate(request.billDate)}</dd></div>
      <div><dt>Total on bill</dt><dd>{money(request.billTotalPaise)}</dd></div>
    </dl>
    <AttachmentView file={request.bill} label="Supplier bill" />
    <div className="wm-table-scroll"><table className="wm-table" style={{ minWidth: 460 }}><thead><tr><th>Part</th><th>Qty</th><th>Unit cost</th><th>Total</th></tr></thead><tbody>
      {request.lines.map((l) => <tr key={l.partId}><td>{state.parts.find((p) => p.id === l.partId)?.name}<small>{state.parts.find((p) => p.id === l.partId)?.sku}</small></td><td>{l.quantity}</td><td>{money(l.unitPaise)}</td><td>{money(l.quantity * l.unitPaise)}</td></tr>)}
    </tbody></table></div>
    <Feedback notice={{ tone: matches ? "success" : "error", text: matches ? `Line total ${money(lineTotal(request.lines))} matches the bill total. Please check the uploaded document before approving.` : `Mismatch: line items total ${money(lineTotal(request.lines))}; bill states ${money(request.billTotalPaise)}. Approval is blocked.` }} />
    {request.status === "Pending" ? <>
      <Field label="Review note / rejection reason"><textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Record the result of your bill verification." maxLength={1000} /></Field>
      <label className="wm-check"><input type="checkbox" checked={verified} onChange={(e) => setVerified(e.target.checked)} />I checked the bill number, date, supplier, quantities and total against the uploaded bill.</label>
      <Feedback notice={notice} />
      <div className="wm-actions">
        <button className="wm-btn" disabled={busy || !matches || !verified} onClick={() => void run(() => dispatch({ type: "review-stock", id: request.id, approve: true, verified, note }), "Approved. Stock was added once to the receiving store.")}>Approve & add stock</button>
        <button className="wm-btn wm-btn-danger" disabled={busy} onClick={() => void run(() => dispatch({ type: "review-stock", id: request.id, approve: false, verified: false, note }), "Request rejected. Stock is unchanged.")}>Reject request</button>
      </div>
    </> : <div className="wm-banner wm-banner-info"><strong>{request.status}.</strong> {request.reviewNote || "Bill verified and stock added."}<p className="wm-help">Reviewed {new Date(request.reviewedAt!).toLocaleString("en-IN")}. This decision cannot be applied a second time.</p></div>}
  </Modal>;
}

function AddPart({ dispatch, onClose }: { dispatch: WorkspaceProps["dispatch"]; onClose: () => void }) {
  const [form, setForm] = useState({ sku: "", name: "", brand: "", model: "", minimum: "3" });
  const { busy, notice, run } = useOperation();
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => dispatch({ type: "add-part", value: { ...form, minimum: Number(form.minimum) } }))) onClose();
  };
  return <Modal title="Add a spare part" onClose={onClose}><form className="wm-form" onSubmit={submit}>
    <div className="wm-fields">
      {([['sku', 'Part SKU'], ['name', 'Part name'], ['brand', 'Brand'], ['model', 'Device / model']] as const).map(([key, label]) => <Field key={key} label={label}><input required maxLength={100} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></Field>)}
      <Field label="Low-stock alert quantity"><input required type="number" min="0" step="1" value={form.minimum} onChange={(e) => setForm({ ...form, minimum: e.target.value })} /></Field>
    </div><p className="wm-help">New parts start at zero stock. Use a verified inward request to add quantities.</p>
    <Feedback notice={notice} /><button className="wm-btn" disabled={busy}>Add part</button>
  </form></Modal>;
}

function SaleForm({ state, dispatch, initialStore, onClose, lockStore }: WorkspaceProps & { initialStore: string; onClose: () => void; lockStore?: string }) {
  const [storeSel, setStore] = useState(initialStore);
  const store = lockStore ?? storeSel;
  const [billNumber, setBillNumber] = useState("");
  const [date, setDate] = useState(today());
  const [lines, setLines] = useState<DraftLine[]>(() => [freshLine()]);
  const { busy, notice, run } = useOperation();
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => dispatch({ type: "sell-parts", value: { storeId: store, billNumber, soldOn: date, lines: readLines(lines) } }))) onClose();
  };
  return <Modal title="Record a sale" onClose={onClose}><form className="wm-form" onSubmit={submit}>
    <div className="wm-fields">{lockStore ? <div className="wm-field"><span>Store</span><strong>{state.franchises.find((f) => f.id === lockStore)?.name}</strong></div> : <StoreSelect value={store} onChange={setStore} />}
      <Field label="Sale invoice number"><input required value={billNumber} onChange={(e) => setBillNumber(e.target.value)} maxLength={80} /></Field>
      <Field label="Sale date"><input required type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} /></Field>
    </div>
    <LineEditor state={state} storeId={store} lines={lines} setLines={setLines} selling />
    <Feedback notice={notice} />
    <p className="wm-help">Saving this sale deducts all listed quantities immediately. A sale cannot exceed the stock at the selected store.</p>
    <button className="wm-btn" disabled={busy}>Record sale & deduct stock</button>
  </form></Modal>;
}

function SparePartsContent({ state, dispatch, lockedStore, franchiseMode = false }: WorkspaceProps & { lockedStore?: string; franchiseMode?: boolean }) {
  const [tab, setTab] = useState("stock");
  const [storeSel, setStore] = useState(lockedStore ?? state.franchises[0]?.id ?? "");
  const store = lockedStore ?? storeSel;
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<"request" | "part" | "sale" | null>(null);
  const [reviewId, setReviewId] = useState("");
  const heading = useRef<HTMLDivElement>(null);
  const pickTab = (next: string) => { setTab(next); heading.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const [requestFilter, setRequestFilter] = useState("All");
  const request = state.requests.find((r) => r.id === reviewId);
  const q = search.trim().toLowerCase();
  const parts = state.parts.filter((p) => `${p.sku} ${p.name} ${p.brand} ${p.model}`.toLowerCase().includes(q));
  const sales = state.sales.filter((s) => s.storeId === store);
  const current = today();
  const requests = state.requests.filter((r) => r.storeId === store && (requestFilter === "All" || r.status === requestFilter));
  const movements = state.movements.filter((m) => m.storeId === store).slice().reverse();
  return <div className="workshop-module">
    <SectionHeading title="Spare Parts" description="Verified stock in. Recorded sales out. Every quantity has a traceable entry."
      action={!franchiseMode ? <Link className="wm-btn wm-btn-secondary" href="/franchise">Franchise portal</Link> : undefined} />
    <div className="wm-toolbar">{lockedStore ? <div className="wm-field"><span>Store workspace</span><strong>{state.franchises.find((f) => f.id === lockedStore)?.name}</strong></div> : <StoreSelect value={store} onChange={setStore} label="Store workspace" />}<div className="wm-actions">
      {!franchiseMode && <button className="wm-btn wm-btn-secondary" onClick={() => setModal("part")}>+ Add part</button>}
      <button className="wm-btn" onClick={() => setModal("request")}>+ Stock request</button>
    </div></div>
    <div ref={heading} style={{ scrollMarginTop: 24 }} />
    <div className="wm-tabs" role="tablist" aria-label="Spare parts views">
      {[["stock", "Current stock"], ["requests", "Inward requests"], ["sales", "Sales"], ["ledger", "Stock ledger"]].map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => pickTab(id)}>{label}{id === "requests" && ` (${state.requests.filter((r) => r.storeId === store && r.status === "Pending").length})`}</button>)}
    </div>
    <div className="wm-summary">
      {[["Today sales", (s: typeof sales[number]) => s.soldOn === current], ["This month", (s: typeof sales[number]) => s.soldOn.startsWith(current.slice(0, 7))], ["This year", (s: typeof sales[number]) => s.soldOn.startsWith(current.slice(0, 4))]].map(([label, predicate]) => {
        const rows = sales.filter(predicate as (s: typeof sales[number]) => boolean);
        return <div key={String(label)}><span>{String(label)}</span><strong>{money(rows.reduce((n, s) => n + lineTotal(s.lines), 0))}</strong><small>{rows.reduce((n, s) => n + s.lines.reduce((t, l) => t + l.quantity, 0), 0)} pieces sold</small></div>;
      })}
    </div>
    {tab === "stock" && <>
      <div className="wm-toolbar"><h3>Franchise stock status</h3><input className="wm-search" aria-label="Search stock" placeholder="Part, brand, model or SKU" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      {parts.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>SKU</th><th>Product / device</th><th className="wm-numeric">Current stock</th><th>Stock status</th></tr></thead><tbody>
        {parts.map((p) => { const qty = stockFor(state, store, p.id); return <tr key={p.id}><td><strong>{p.sku}</strong></td><td>{p.name}<small>{p.brand} / {p.model}</small></td><td className="wm-numeric"><strong>{qty} pcs</strong></td><td><StatusBadge status={qty <= p.minimum ? "Low stock" : "Available"} /><small>Alert at {p.minimum} pcs</small></td></tr>; })}
      </tbody></table></div> : <Empty>No parts match your search. Add a part to the catalogue to get started.</Empty>}
    </>}
    {tab === "requests" && <>
      <div className="wm-toolbar"><h3>Bill verification queue</h3><Field label="Request status"><select value={requestFilter} onChange={(e) => setRequestFilter(e.target.value)}>{["All", "Pending", "Approved", "Rejected"].map((s) => <option key={s}>{s}</option>)}</select></Field></div>
      {requests.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Request</th><th>Supplier bill</th><th>Total</th><th>Status</th><th>Action</th></tr></thead><tbody>
        {requests.map((r) => <tr key={r.id}><td><strong>{r.id}</strong><small>{r.requestedBy} / {r.source}</small></td><td>{r.supplier}<small>{r.billNumber} / {displayDate(r.billDate)}</small></td><td>{money(r.billTotalPaise)}{lineTotal(r.lines) !== r.billTotalPaise && <small className="wm-error">Total mismatch</small>}</td><td><StatusBadge status={r.status} /></td><td>{franchiseMode && r.status === "Pending" ? <span className="wm-help">Awaiting admin verification</span> : <button className="wm-btn wm-btn-secondary wm-btn-small" onClick={() => setReviewId(r.id)}>{r.status === "Pending" ? "Verify bill" : "View request"}</button>}</td></tr>)}
      </tbody></table></div> : <Empty>No {requestFilter.toLowerCase() === "all" ? "" : requestFilter.toLowerCase()} inward requests for this store. A request will not add stock until approved.</Empty>}
    </>}
    {tab === "sales" && <>
      <div className="wm-toolbar"><h3>Sales register</h3><button className="wm-btn" onClick={() => setModal("sale")}>+ Record sale</button></div>
      {sales.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Sale</th><th>Invoice</th><th>Date</th><th>Items sold</th><th className="wm-numeric">Total</th></tr></thead><tbody>
        {sales.map((s) => <tr key={s.id}><td>{s.id}</td><td>{s.billNumber}</td><td>{displayDate(s.soldOn)}</td><td>{s.lines.map((l) => <p key={l.partId}>{state.parts.find((p) => p.id === l.partId)?.sku} x {l.quantity}</p>)}</td><td className="wm-numeric">{money(lineTotal(s.lines))}</td></tr>)}
      </tbody></table></div> : <Empty>No sales recorded for this store. Record a sale to deduct available stock.</Empty>}
    </>}
    {tab === "ledger" && <>
      <h3>Stock movement ledger</h3>
      {movements.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Time</th><th>Part</th><th>Movement</th><th>Reference</th><th className="wm-numeric">Quantity</th></tr></thead><tbody>
        {movements.map((m) => <tr key={m.id}><td>{new Date(m.at).toLocaleString("en-IN")}</td><td>{state.parts.find((p) => p.id === m.partId)?.sku}</td><td>{m.kind}</td><td>{m.reference}</td><td className="wm-numeric"><strong>{m.delta > 0 ? "+" : ""}{m.delta}</strong></td></tr>)}
      </tbody></table></div> : <Empty>No stock movements yet.</Empty>}
    </>}
    {!franchiseMode && <LocalNote files />}
    {modal === "part" && <AddPart dispatch={dispatch} onClose={() => setModal(null)} />}
    {modal === "request" && <Modal title="New stock request" onClose={() => setModal(null)}><StockRequestForm state={state} dispatch={dispatch} source={franchiseMode ? "Franchise" : "Admin"} initialStore={store} lockStore={lockedStore} /></Modal>}
    {modal === "sale" && <SaleForm state={state} dispatch={dispatch} initialStore={store} onClose={() => setModal(null)} lockStore={lockedStore} />}
    {request && <RequestReview state={state} dispatch={dispatch} request={request} onClose={() => setReviewId("")} />}
  </div>;
}

export default function SpareParts({ lockedStore, franchiseMode }: { lockedStore?: string; franchiseMode?: boolean } = {}) {
  const { state, dispatch } = useWorkshop();
  if (!state) return <WorkspaceLoading />;
  return <SparePartsContent state={state} dispatch={dispatch} lockedStore={lockedStore} franchiseMode={franchiseMode} />;
}

export function FranchiseRequestPage() {
  const { state, dispatch } = useWorkshop();
  const [store, setStore] = useState("");
  return <div className="workshop-module wm-public">
    <nav className="wm-public-nav"><Link href="/" className="wm-public-brand">Mob<span>Fixo</span></Link><Link href="/" className="wm-btn wm-btn-secondary">Back to website</Link></nav>
    <main className="wm-public-content">
      <header><span className="wm-eyebrow">Franchise / stock inward</span><h1>Send a bill.<br />Keep stock accountable.</h1><p>Choose your store, attach the supplier bill and send the parts for admin verification. Approval adds stock; rejection leaves it unchanged.</p></header>
      <div className="wm-banner wm-banner-info">Demo franchise form. There is no franchise authentication in this browser-only preview. Do not upload real bills or personal information.</div>
      {!state ? <WorkspaceLoading /> : <>
        <StockRequestForm state={state} dispatch={dispatch} />
        <section className="wm-form"><SectionHeading title="Request status" description="Check submissions stored in this browser." /><StoreSelect value={store} onChange={setStore} label="Check requests for store" />
          {store && (state.requests.some((r) => r.storeId === store) ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Request</th><th>Bill</th><th>Status</th><th>Admin note</th></tr></thead><tbody>
            {state.requests.filter((r) => r.storeId === store).map((r) => <tr key={r.id}><td>{r.id}</td><td>{r.billNumber}</td><td><StatusBadge status={r.status} /></td><td>{r.reviewNote || "Awaiting verification"}</td></tr>)}
          </tbody></table></div> : <Empty>No requests for {state.franchises.find((s) => s.id === store)?.name ?? "this store"}.</Empty>)}
        </section>
      </>}
    </main>
  </div>;
}