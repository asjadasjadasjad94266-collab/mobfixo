import { INITIAL_REPAIR_ORDERS, ORDER_STATUSES, type RepairOrder } from "./orders";

export const STORE_OPTIONS = [
  { id: "dwarka", name: "MOBFIXO DWARKA" },
  { id: "imphal", name: "ASR FIXIT IMPHAL 23" },
  { id: "damanjodi", name: "NEAR INDIAN OIL PETROL PUMP DAMANJODI" },
  { id: "latur", name: "MOBFIXO LATUR" },
] as const;

export type Attachment = { id: string; name: string; type: string; size: number; dataUrl: string };
export type Decision = "Pending" | "Approved" | "Rejected";
export type Part = { id: string; sku: string; name: string; brand: string; model: string; minimum: number };
export type PartLine = { partId: string; quantity: number; unitPaise: number };
export type StockRequest = {
  id: string; storeId: string; requestedBy: string; source: "Franchise" | "Admin";
  supplier: string; billNumber: string; billDate: string; billTotalPaise: number;
  lines: PartLine[]; bill: Attachment; status: Decision; createdAt: string;
  reviewNote: string; reviewedAt: string | null;
};
export type RequestInput = Omit<StockRequest, "id" | "status" | "createdAt" | "reviewNote" | "reviewedAt">;
export type Sale = { id: string; storeId: string; billNumber: string; soldOn: string; lines: PartLine[]; createdAt: string };
export type Movement = {
  id: string; storeId: string; partId: string; delta: number;
  kind: "Opening stock" | "Approved inward" | "Sale"; reference: string; at: string;
};
export type RepairBill = {
  id: string; orderId: string; storeId: string; device: string; service: string;
  serviceDate: string; amountPaise: number; warrantyDays: number;
  status: "Delivered" | "Cancelled"; source: "Demo" | "Order";
};
export type ClaimPhotos = { front: Attachment; back: Attachment; side: Attachment };
export type WarrantyClaim = {
  id: string; billId: string; customer: string; phone: string; remarks: string;
  photos: ClaimPhotos; submittedAt: string; status: Decision; reviewNote: string; reviewedAt: string | null;
};
export type Technician = {
  id: string; storeId: string; name: string; email: string; phone: string;
  address: string; role: string; joinedOn: string; active: boolean;
  photo: Attachment; idFront: Attachment; idBack: Attachment;
  qualificationFront?: Attachment; qualificationBack?: Attachment; updatedAt: string;
};
export type TechnicianInput = Omit<Technician, "id" | "updatedAt">;
export type WorkshopState = {
  version: 1; parts: Part[]; requests: StockRequest[]; sales: Sale[]; movements: Movement[];
  bills: RepairBill[]; claims: WarrantyClaim[]; technicians: Technician[]; orders: RepairOrder[];
};

export type WorkshopAction =
  | { type: "add-part"; value: Omit<Part, "id"> }
  | { type: "request-stock"; value: RequestInput }
  | { type: "review-stock"; id: string; approve: boolean; verified: boolean; note: string }
  | { type: "sell-parts"; value: Omit<Sale, "id" | "createdAt"> }
  | { type: "record-bill"; value: RepairBill }
  | { type: "cancel-bill"; orderId: string }
  | { type: "update-order"; id: string; patch: Partial<RepairOrder> }
  | { type: "delete-order"; id: string }
  | { type: "submit-claim"; value: Pick<WarrantyClaim, "billId" | "customer" | "phone" | "remarks" | "photos"> }
  | { type: "review-claim"; id: string; approve: boolean; photosReviewed: boolean; note: string }
  | { type: "save-technician"; id?: string; value: TechnicianInput }
  | { type: "delete-technician"; id: string };

export const uid = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
export const normalize = (value: string) => value.trim().replace(/\s+/g, " ").toLocaleLowerCase();
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export function dayValue(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return NaN;
  const n = Date.parse(`${date}T00:00:00Z`);
  return Number.isFinite(n) && new Date(n).toISOString().slice(0, 10) === date ? n : NaN;
}
export const addDays = (date: string, count: number) => new Date(dayValue(date) + count * 86400000).toISOString().slice(0, 10);
export const displayDate = (date: string) => Number.isFinite(dayValue(date))
  ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
  : date;
export const money = (paise: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(paise / 100);
export function toPaise(raw: string) {
  if (!/^\d+(\.\d{1,2})?$/.test(raw.trim())) throw new Error("Enter a non-negative amount with at most two decimal places.");
  const n = Math.round(Number(raw) * 100);
  if (!Number.isSafeInteger(n) || n > 10000000000) throw new Error("Amount is too large.");
  return n;
}
export const lineTotal = (lines: PartLine[]) => lines.reduce((n, l) => n + l.quantity * l.unitPaise, 0);
export const stockFor = (state: WorkshopState, storeId: string, partId: string) => state.movements
  .filter((m) => m.storeId === storeId && m.partId === partId).reduce((n, m) => n + m.delta, 0);
export const storeName = (id: string) => STORE_OPTIONS.find((s) => s.id === id)?.name ?? id;
export const findBill = (state: WorkshopState, query: string) => state.bills.find(
  (bill) => normalize(bill.id) === normalize(query) || normalize(bill.orderId) === normalize(query),
);

export function checkWarranty(bill: RepairBill, onDate = today()) {
  const start = dayValue(bill.serviceDate);
  const current = dayValue(onDate);
  if (!Number.isFinite(start) || !Number.isFinite(current)) return { eligible: false, label: "Invalid bill date", expires: "", daysLeft: 0 };
  const expires = addDays(bill.serviceDate, bill.warrantyDays);
  if (bill.status !== "Delivered") return { eligible: false, label: "Bill cancelled", expires, daysLeft: 0 };
  if (bill.warrantyDays <= 0) return { eligible: false, label: "No warranty on this service", expires, daysLeft: 0 };
  if (current < start) return { eligible: false, label: "Warranty not started", expires, daysLeft: 0 };
  const daysLeft = Math.floor((dayValue(expires) - current) / 86400000);
  return { eligible: daysLeft >= 0, label: daysLeft >= 0 ? "In warranty" : "Out of warranty", expires, daysLeft: Math.max(0, daysLeft) };
}

export function createWorkshopSeed(date = today()): WorkshopState {
  const parts: Part[] = [
    { id: "display-13", sku: "DSP-IP13", name: "Touch and LCD assembly", brand: "Apple", model: "iPhone 13", minimum: 3 },
    { id: "battery-s23", sku: "BAT-S23", name: "Replacement battery", brand: "Samsung", model: "Galaxy S23", minimum: 4 },
    { id: "port-nord", sku: "USB-NORD", name: "USB-C charging board", brand: "OnePlus", model: "Nord CE 4", minimum: 3 },
  ];
  return {
    version: 1, parts, requests: [], sales: [], claims: [], technicians: [], orders: INITIAL_REPAIR_ORDERS,
    movements: [
      ...parts.map((p, i) => ({ id: `opening-${p.id}`, storeId: "dwarka", partId: p.id, delta: [8, 12, 5][i], kind: "Opening stock" as const, reference: "DEMO-OPENING", at: `${date}T09:00:00` })),
      { id: "opening-latur", storeId: "latur", partId: "display-13", delta: 2, kind: "Opening stock", reference: "DEMO-OPENING", at: `${date}T09:00:00` },
    ],
    bills: [
      { id: "MF-DEMO-IN", orderId: "DEMO-1001", storeId: "dwarka", device: "iPhone 13", service: "Screen replacement", serviceDate: addDays(date, -20), amountPaise: 149900, warrantyDays: 90, status: "Delivered", source: "Demo" },
      { id: "MF-DEMO-OUT", orderId: "DEMO-1002", storeId: "dwarka", device: "Galaxy S23", service: "Battery replacement", serviceDate: addDays(date, -120), amountPaise: 89900, warrantyDays: 90, status: "Delivered", source: "Demo" },
      { id: "MF-DEMO-NONE", orderId: "DEMO-1003", storeId: "imphal", device: "OnePlus Nord", service: "Diagnosis only", serviceDate: addDays(date, -2), amountPaise: 14900, warrantyDays: 0, status: "Delivered", source: "Demo" },
    ],
  };
}

function ensure(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message);
}
function validStore(storeId: string) {
  ensure(STORE_OPTIONS.some((s) => s.id === storeId), "Select a valid store first.");
}
function validAmount(n: number) {
  ensure(Number.isSafeInteger(n) && n >= 0 && n <= 10000000000, "Enter a valid non-negative amount.");
}
export function validateAttachment(file: Attachment | undefined, imagesOnly = false) {
  ensure(file, "Please upload the required document.");
  const types = imagesOnly ? ["image/jpeg", "image/png", "image/webp"] : ["image/jpeg", "image/png", "image/webp", "application/pdf"];
  ensure(types.includes(file.type) && file.dataUrl.startsWith(`data:${file.type};base64,`), "Unsupported document. Use JPG, PNG, WebP or PDF.");
  ensure(file.size > 0 && file.size <= 2 * 1024 * 1024 && file.dataUrl.length < 3000000, "Each document must be 2 MB or smaller.");
}
function validLines(state: WorkshopState, lines: PartLine[]) {
  ensure(lines.length > 0 && lines.length <= 30, "Add between 1 and 30 line items.");
  const seen = new Set<string>();
  for (const l of lines) {
    ensure(state.parts.some((p) => p.id === l.partId), "Choose a valid part for every line.");
    ensure(!seen.has(l.partId), "A part can appear only once. Combine its quantities.");
    seen.add(l.partId);
    ensure(Number.isSafeInteger(l.quantity) && l.quantity > 0 && l.quantity <= 100000, "Quantity must be a positive whole number.");
    validAmount(l.unitPaise);
  }
  validAmount(lineTotal(lines));
}
function validDate(date: string, onDate: string) {
  ensure(Number.isFinite(dayValue(date)) && date <= onDate, "Enter a valid date, not a future date.");
}

// All stock checks and the matching ledger entry are committed together by the storage transaction.
export function applyWorkshopAction(state: WorkshopState, action: WorkshopAction, at = new Date().toISOString(), onDate = today()): WorkshopState {
  switch (action.type) {
    case "add-part": {
      const p = action.value;
      ensure(p.name.trim() && p.sku.trim() && p.brand.trim() && p.model.trim(), "SKU, part name, brand and model are required.");
      ensure(!state.parts.some((x) => normalize(x.sku) === normalize(p.sku)), "This SKU already exists.");
      ensure(Number.isInteger(p.minimum) && p.minimum >= 0, "Low-stock threshold must be a non-negative whole number.");
      return { ...state, parts: [...state.parts, { ...p, sku: p.sku.trim().toUpperCase(), name: p.name.trim(), brand: p.brand.trim(), model: p.model.trim(), id: uid("PART") }] };
    }
    case "request-stock": {
      const r = action.value;
      validStore(r.storeId); validLines(state, r.lines); validAmount(r.billTotalPaise); validDate(r.billDate, onDate); validateAttachment(r.bill);
      ensure(r.requestedBy.trim() && r.supplier.trim() && r.billNumber.trim(), "Requester, supplier and bill number are required.");
      ensure(!state.requests.some((x) => x.status !== "Rejected" && x.storeId === r.storeId && normalize(x.supplier) === normalize(r.supplier) && normalize(x.billNumber) === normalize(r.billNumber)), "This bill already has a pending or approved request for this store.");
      return { ...state, requests: [{ ...r, billNumber: r.billNumber.trim(), supplier: r.supplier.trim(), requestedBy: r.requestedBy.trim(), id: uid("IN"), status: "Pending", createdAt: at, reviewNote: "", reviewedAt: null }, ...state.requests] };
    }
    case "review-stock": {
      const r = state.requests.find((x) => x.id === action.id);
      ensure(r && r.status === "Pending", "This request has already been reviewed or no longer exists.");
      ensure(action.approve || action.note.trim(), "Enter a reason before rejecting the request.");
      if (action.approve) {
        ensure(action.verified, "Confirm that the uploaded bill and all line items have been verified.");
        ensure(lineTotal(r.lines) === r.billTotalPaise, "Bill total does not match the line items. Reject and request a corrected bill.");
        validLines(state, r.lines); validateAttachment(r.bill);
      }
      return {
        ...state,
        requests: state.requests.map((x) => x.id === r.id ? { ...x, status: action.approve ? "Approved" : "Rejected", reviewNote: action.note.trim(), reviewedAt: at } : x),
        movements: action.approve ? [...state.movements, ...r.lines.map((l) => ({ id: uid("MOV"), storeId: r.storeId, partId: l.partId, delta: l.quantity, kind: "Approved inward" as const, reference: r.id, at }))] : state.movements,
      };
    }
    case "sell-parts": {
      const sale = action.value;
      validStore(sale.storeId); validLines(state, sale.lines); validDate(sale.soldOn, onDate);
      ensure(sale.billNumber.trim(), "Sale invoice number is required.");
      ensure(!state.sales.some((x) => x.storeId === sale.storeId && normalize(x.billNumber) === normalize(sale.billNumber)), "This sale invoice has already been recorded for the store.");
      for (const l of sale.lines) {
        ensure(stockFor(state, sale.storeId, l.partId) >= l.quantity, `Insufficient stock for ${state.parts.find((p) => p.id === l.partId)?.name}. Stock cannot go below zero.`);
      }
      const id = uid("SALE");
      return {
        ...state, sales: [{ ...sale, billNumber: sale.billNumber.trim(), id, createdAt: at }, ...state.sales],
        movements: [...state.movements, ...sale.lines.map((l) => ({ id: uid("MOV"), storeId: sale.storeId, partId: l.partId, delta: -l.quantity, kind: "Sale" as const, reference: id, at }))],
      };
    }
    case "record-bill": {
      const bill = action.value;
      validStore(bill.storeId); validDate(bill.serviceDate, onDate); validAmount(bill.amountPaise);
      ensure(bill.id.trim() && bill.orderId.trim() && bill.service.trim() && bill.device.trim(), "Bill details are incomplete.");
      ensure(Number.isInteger(bill.warrantyDays) && bill.warrantyDays >= 0 && bill.warrantyDays <= 730, "Warranty must be between 0 and 730 days.");
      const existing = state.bills.find((b) => normalize(b.id) === normalize(bill.id) || normalize(b.orderId) === normalize(bill.orderId));
      if (existing && bill.source === "Order" && existing.orderId === bill.orderId) return state;
      ensure(!existing, "This bill or order ID is already registered. The warranty start date cannot be reset.");
      return { ...state, bills: [...state.bills, bill] };
    }
    case "cancel-bill":
      return { ...state, bills: state.bills.map((b) => b.orderId === action.orderId ? { ...b, status: "Cancelled" } : b) };
    case "update-order": {
      const old = state.orders.find((o) => o.id === action.id);
      ensure(old, "Order not found.");
      if (action.patch.status) ensure(ORDER_STATUSES.includes(action.patch.status), "Invalid order status.");
      if (action.patch.inventoryCost !== undefined) {
        ensure(!old.inventoryLocked, "Inventory cost was already saved and is locked.");
        ensure(action.patch.inventoryCost !== null, "Inventory cost is required.");
        validAmount(Math.round(action.patch.inventoryCost * 100));
      }
      const next = { ...old, ...action.patch, id: old.id };
      const store = STORE_OPTIONS.find((s) => s.name === next.store);
      ensure(store, "Select a valid store.");
      let bills = state.bills;
      if (action.patch.status === "DELIVERED") {
        const existing = bills.find((b) => b.orderId === old.id);
        next.delivery = displayDate(existing?.serviceDate ?? onDate);
        if (!existing) bills = [...bills, {
          id: `MF-${old.id}`, orderId: old.id, storeId: store.id,
          device: old.items.map((it) => it.device).join(", "), service: old.items.map((it) => it.service).join(", "),
          serviceDate: onDate, amountPaise: Math.round(old.items.reduce((n, it) => n + it.cost, 0) * 100),
          warrantyDays: old.items.every((it) => /diagnos/i.test(it.service)) ? 0 : 90,
          status: "Delivered", source: "Order",
        }];
      }
      if (action.patch.status === "ORDER CANCELLED") bills = bills.map((b) => b.orderId === old.id ? { ...b, status: "Cancelled" } : b);
      return { ...state, bills, orders: state.orders.map((o) => o.id === old.id ? next : o) };
    }
    case "delete-order":
      ensure(state.orders.some((o) => o.id === action.id), "Order not found.");
      return { ...state, orders: state.orders.filter((o) => o.id !== action.id) };
    case "submit-claim": {
      const c = action.value;
      const bill = state.bills.find((b) => b.id === c.billId);
      ensure(bill, "No matching bill found. Compare the bill ID again.");
      ensure(checkWarranty(bill, onDate).eligible, "This bill is not in warranty. A warranty claim cannot be submitted.");
      ensure(c.customer.trim().length >= 2 && c.remarks.trim().length >= 10, "Enter your name and describe the issue in at least 10 characters.");
      ensure(/^\+?[\d\s()-]{10,18}$/.test(c.phone) && c.phone.replace(/\D/g, "").length >= 10, "Enter a valid contact number.");
      for (const key of ["front", "back", "side"] as const) validateAttachment(c.photos[key], true);
      ensure(!state.claims.some((x) => x.billId === bill.id && x.status !== "Rejected"), "This bill already has an active claim. Please wait for the admin review.");
      return { ...state, claims: [{ ...c, customer: c.customer.trim(), remarks: c.remarks.trim(), id: uid("CLM"), submittedAt: `${onDate}T${at.split("T")[1]}`, status: "Pending", reviewNote: "", reviewedAt: null }, ...state.claims] };
    }
    case "review-claim": {
      const c = state.claims.find((x) => x.id === action.id);
      ensure(c && c.status === "Pending", "This claim has already been reviewed or no longer exists.");
      ensure(action.note.trim(), "Add a review note or rejection reason.");
      if (action.approve) {
        const bill = state.bills.find((b) => b.id === c.billId);
        ensure(bill && checkWarranty(bill, c.submittedAt.slice(0, 10)).eligible, "The claim was not covered on its submission date, or the bill was cancelled.");
        ensure(action.photosReviewed, "Confirm the bill and all three damage photos have been checked.");
      }
      return { ...state, claims: state.claims.map((x) => x.id === c.id ? { ...x, status: action.approve ? "Approved" : "Rejected", reviewNote: action.note.trim(), reviewedAt: at } : x) };
    }
    case "save-technician": {
      const t = action.value;
      validStore(t.storeId); validDate(t.joinedOn, onDate);
      ensure(t.name.trim().length >= 2 && t.address.trim().length >= 5 && t.role.trim(), "Name, address and role are required.");
      ensure(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.email), "Enter a valid email address.");
      ensure(t.phone.replace(/\D/g, "").length >= 10 && /^[+\d\s()-]+$/.test(t.phone), "Enter a valid contact number.");
      ensure(!state.technicians.some((x) => x.id !== action.id && normalize(x.email) === normalize(t.email)), "An employee with this email already exists.");
      validateAttachment(t.photo, true); validateAttachment(t.idFront); validateAttachment(t.idBack);
      if (t.qualificationFront) validateAttachment(t.qualificationFront);
      if (t.qualificationBack) validateAttachment(t.qualificationBack);
      if (action.id) ensure(state.technicians.some((x) => x.id === action.id), "Employee not found. Reload the directory.");
      const record = { ...t, name: t.name.trim(), email: normalize(t.email), address: t.address.trim(), id: action.id ?? uid("EMP"), updatedAt: at };
      return { ...state, technicians: action.id ? state.technicians.map((x) => x.id === action.id ? record : x) : [record, ...state.technicians] };
    }
    case "delete-technician":
      ensure(state.technicians.some((t) => t.id === action.id), "Employee not found.");
      return { ...state, technicians: state.technicians.filter((t) => t.id !== action.id) };
  }
}