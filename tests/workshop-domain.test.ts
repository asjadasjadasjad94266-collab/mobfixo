import test from "node:test";
import assert from "node:assert/strict";
import {
  addDays, applyWorkshopAction as apply, checkWarranty, createWorkshopSeed, findBill, lineTotal,
  stockFor, toPaise, SEED_OWNERS, type Attachment, type RequestInput, type TechnicianInput, type WorkshopState,
} from "../src/lib/workshop/domain";

const DATE = "2026-06-15";
const AT = `${DATE}T12:00:00.000Z`;
const photo: Attachment = { id: "photo", name: "sample.png", type: "image/png", size: 68, dataUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+x2ioAAAAASUVORK5CYII=" };
const initial = () => createWorkshopSeed(DATE);
const commit = (state: WorkshopState, action: Parameters<typeof apply>[1]) => apply(state, action, AT, DATE);
const request: RequestInput = {
  storeId: "dwarka", requestedBy: "Demo franchise", source: "Franchise", supplier: "Sample supplier",
  billNumber: "INV-1", billDate: DATE, billTotalPaise: 20000, bill: photo,
  lines: [{ partId: "display-13", quantity: 2, unitPaise: 10000 }],
};
const pending = (value: RequestInput = request) => commit(initial(), { type: "request-stock", value });
const tech: TechnicianInput = {
  storeId: "dwarka", name: "Demo Employee", email: "demo@example.com", phone: "9000000000", address: "Sample address, Delhi",
  role: "Repair technician", joinedOn: DATE, active: true, photo, idFront: photo, idBack: photo,
};

test("request does not change stock until verified and approved", () => {
  let state = pending();
  assert.equal(stockFor(state, "dwarka", "display-13"), 8);
  const id = state.requests[0].id;
  assert.throws(() => commit(state, { type: "review-stock", id, approve: true, verified: false, note: "" }), /Confirm/);
  state = commit(state, { type: "review-stock", id, approve: true, verified: true, note: "Bill correct" });
  assert.equal(stockFor(state, "dwarka", "display-13"), 10);
  assert.equal(stockFor(state, "latur", "display-13"), 2);
  assert.throws(() => commit(state, { type: "review-stock", id, approve: true, verified: true, note: "" }), /already/);
});
test("mismatched supplier bill cannot add stock", () => {
  const state = pending({ ...request, billTotalPaise: 19999 });
  assert.throws(() => commit(state, { type: "review-stock", id: state.requests[0].id, approve: true, verified: true, note: "" }), /does not match/);
  assert.equal(stockFor(state, "dwarka", "display-13"), 8);
});
test("reject requires reason and leaves stock unchanged", () => {
  const state = pending();
  const id = state.requests[0].id;
  assert.throws(() => commit(state, { type: "review-stock", id, approve: false, verified: false, note: " " }), /reason/);
  const next = commit(state, { type: "review-stock", id, approve: false, verified: false, note: "Wrong bill" });
  assert.equal(next.requests[0].status, "Rejected");
  assert.deepEqual(next.movements, state.movements);
});
test("duplicate bill cannot create a second pending inward", () => {
  assert.throws(() => commit(pending(), { type: "request-stock", value: { ...request, billNumber: " inv-1 ", supplier: "sample SUPPLIER" } }), /already/);
});
test("invalid quantities, dates, files and unknown parts are rejected", () => {
  for (const quantity of [0, -1, 1.5, NaN]) {
    assert.throws(() => pending({ ...request, lines: [{ ...request.lines[0], quantity }] }), /Quantity/);
  }
  assert.throws(() => pending({ ...request, billDate: "2026-06-16" }), /future/);
  assert.throws(() => pending({ ...request, billDate: "2026-02-30" }), /date/);
  assert.throws(() => pending({ ...request, bill: { ...photo, size: 3000000 } }), /2 MB/);
  assert.throws(() => pending({ ...request, lines: [{ ...request.lines[0], partId: "missing" }] }), /valid part/);
});
test("sales subtract stock; over-selling is atomic and blocked", () => {
  const state = initial();
  assert.throws(() => commit(state, { type: "sell-parts", value: { storeId: "dwarka", billNumber: "S-FAIL", soldOn: DATE,
    lines: [{ partId: "display-13", quantity: 2, unitPaise: 10000 }, { partId: "battery-s23", quantity: 13, unitPaise: 5000 }] } }), /Insufficient/);
  assert.equal(state.sales.length, 0);
  assert.equal(stockFor(state, "dwarka", "display-13"), 8);
  const next = commit(state, { type: "sell-parts", value: { storeId: "dwarka", billNumber: "S-1", soldOn: DATE, lines: [{ partId: "display-13", quantity: 8, unitPaise: 12500 }] } });
  assert.equal(stockFor(next, "dwarka", "display-13"), 0);
  assert.equal(lineTotal(next.sales[0].lines), 100000);
  assert.throws(() => commit(next, { type: "sell-parts", value: { ...next.sales[0] } }), /already/);
});
test("duplicate line items cannot bypass stock checks", () => {
  assert.throws(() => commit(initial(), { type: "sell-parts", value: { storeId: "dwarka", billNumber: "S-2", soldOn: DATE,
    lines: [{ partId: "display-13", quantity: 5, unitPaise: 100 }, { partId: "display-13", quantity: 5, unitPaise: 100 }] } }), /only once/);
});
test("price parsing preserves zero and decimal paise", () => {
  assert.equal(toPaise("0"), 0);
  assert.equal(toPaise("149.25"), 14925);
  for (const value of ["", "-2", "Infinity", "1.234", "123junk", "1e5"]) assert.throws(() => toPaise(value));
});
test("warranty looks up both bill and order IDs case-insensitively", () => {
  assert.equal(findBill(initial(), " mf-demo-in ")?.orderId, "DEMO-1001");
  assert.equal(findBill(initial(), "demo-1001")?.id, "MF-DEMO-IN");
  assert.equal(findBill(initial(), "unknown"), undefined);
});
test("warranty dates are inclusive and handle expired/future/no-cover bills", () => {
  const state = initial();
  const bill = state.bills[0];
  assert.equal(checkWarranty(bill, DATE).eligible, true);
  assert.equal(checkWarranty(bill, addDays(bill.serviceDate, 90)).eligible, true);
  assert.equal(checkWarranty(bill, addDays(bill.serviceDate, 91)).eligible, false);
  assert.equal(checkWarranty(bill, addDays(bill.serviceDate, -1)).label, "Warranty not started");
  assert.equal(checkWarranty(state.bills[1], DATE).label, "Out of warranty");
  assert.equal(checkWarranty(state.bills[2], DATE).eligible, false);
  assert.equal(checkWarranty({ ...bill, status: "Cancelled" }, DATE).eligible, false);
  assert.equal(checkWarranty({ ...bill, serviceDate: "2026-02-30" }, DATE).eligible, false);
});
const claimInput = { billId: "MF-DEMO-IN", customer: "Demo Customer", phone: "9000000000", remarks: "The display has stopped responding.", photos: { front: photo, back: photo, side: photo } };
test("claim requires matching eligible invoice and all photo views", () => {
  assert.throws(() => commit(initial(), { type: "submit-claim", value: { ...claimInput, billId: "unknown" } }), /matching bill/);
  assert.throws(() => commit(initial(), { type: "submit-claim", value: { ...claimInput, billId: "MF-DEMO-OUT" } }), /not in warranty/);
  assert.throws(() => commit(initial(), { type: "submit-claim", value: { ...claimInput, photos: { front: photo, back: photo } as typeof claimInput.photos } }), /required document/);
  const state = commit(initial(), { type: "submit-claim", value: claimInput });
  assert.equal(state.claims[0].status, "Pending");
  assert.throws(() => commit(state, { type: "submit-claim", value: claimInput }), /active claim/);
});
test("admin reviews coverage on submission date and cannot approve twice", () => {
  let state = commit(initial(), { type: "submit-claim", value: claimInput });
  const id = state.claims[0].id;
  assert.throws(() => commit(state, { type: "review-claim", id, approve: true, photosReviewed: false, note: "Checked" }), /photos/);
  state = apply(state, { type: "review-claim", id, approve: true, photosReviewed: true, note: "Bill and condition verified" }, "2027-01-01T12:00:00Z", "2027-01-01");
  assert.equal(state.claims[0].status, "Approved");
  assert.throws(() => commit(state, { type: "review-claim", id, approve: false, photosReviewed: true, note: "Changing mind" }), /already/);
});
test("a cancelled bill blocks approval; rejection needs a reason", () => {
  let state = commit(initial(), { type: "submit-claim", value: claimInput });
  const id = state.claims[0].id;
  state = commit(state, { type: "cancel-bill", orderId: "DEMO-1001" });
  assert.throws(() => commit(state, { type: "review-claim", id, approve: true, photosReviewed: true, note: "Checked" }), /cancelled/);
  assert.throws(() => commit(state, { type: "review-claim", id, approve: false, photosReviewed: true, note: "" }), /reason/);
  assert.equal(commit(state, { type: "review-claim", id, approve: false, photosReviewed: false, note: "Bill cancelled" }).claims[0].status, "Rejected");
});
test("technician add/edit/delete preserves files without storing a password", () => {
  let state = commit(initial(), { type: "save-technician", value: tech });
  const id = state.technicians[0].id;
  assert.equal("password" in state.technicians[0], false);
  assert.throws(() => commit(state, { type: "save-technician", value: { ...tech, email: "DEMO@example.com" } }), /already/);
  state = commit(state, { type: "save-technician", id, value: { ...tech, name: "Updated Demo", storeId: "latur" } });
  assert.equal(state.technicians[0].photo.dataUrl, photo.dataUrl);
  assert.equal(state.technicians[0].storeId, "latur");
  assert.equal(commit(state, { type: "delete-technician", id }).technicians.length, 0);
});
test("technician validates store, email, contact and documents", () => {
  assert.throws(() => commit(initial(), { type: "save-technician", value: { ...tech, storeId: "" } }), /store/);
  assert.throws(() => commit(initial(), { type: "save-technician", value: { ...tech, email: "invalid" } }), /email/);
  assert.throws(() => commit(initial(), { type: "save-technician", value: { ...tech, phone: "123" } }), /contact/);
  assert.throws(() => commit(initial(), { type: "save-technician", value: { ...tech, idBack: undefined as unknown as Attachment } }), /document/);
});
test("delivering an order issues its bill once and never resets service date", () => {
  let state = initial();
  state.orders = [{ ...state.orders[0], items: [{ device: "iPhone 13", service: "Screen replacement", cost: 1499 }] }];
  state = commit(state, { type: "update-order", id: "731012658", patch: { status: "DELIVERED" } });
  let bill = findBill(state, "731012658")!;
  assert.equal(bill.serviceDate, DATE);
  assert.equal(bill.amountPaise, 149900);
  assert.equal(bill.warrantyDays, 90);
  state = apply(state, { type: "update-order", id: "731012658", patch: { status: "DELIVERED" } }, "2026-07-01T12:00:00Z", "2026-07-01");
  bill = findBill(state, "731012658")!;
  assert.equal(bill.serviceDate, DATE);
  assert.equal(state.bills.filter((b) => b.orderId === "731012658").length, 1);
});
test("duplicate bill IDs cannot overwrite existing coverage", () => {
  const state = initial();
  assert.throws(() => commit(state, { type: "record-bill", value: { ...state.bills[0], serviceDate: DATE } }), /already registered/);
});
/* ---------------------------- franchise ---------------------------- */
import { hashPassword, verifyPassword } from "../src/lib/workshop/auth";
import type { FranchiseInput, OwnerInput } from "../src/lib/workshop/domain";
const ownerInput: OwnerInput = { name: "New Owner", email: "new.owner@example.com", phone: "9111111111", address: "Owner demo address, Delhi", passwordHash: "derived-hash", passwordSalt: "salt" };
const franchiseInput: FranchiseInput = {
  ownerId: "", name: "MOBFIXO TEST STORE", managerName: "Test Manager", storeEmail: "store@example.com",
  location: "Test location", city: "Delhi", gst: "", contact: "9222222222", faceNumber: "9222222222",
  maxDiscount: 10, address: "Test complete address, Delhi 110001", description: "Test store.",
};
test("owner must be added before a franchise and emails stay unique", () => {
  let state = initial();
  const owner = commit(state, { type: "save-owner", value: ownerInput });
  const ownerId = owner.owners[0].id;
  assert.equal(owner.owners[0].email, "new.owner@example.com");
  assert.throws(() => commit(owner, { type: "save-owner", value: { ...ownerInput, email: "NEW.OWNER@example.com" } }), /already exists/);
  assert.throws(() => commit(state, { type: "save-franchise", value: { ...franchiseInput, ownerId: "missing" } }), /owner first/);
  state = commit(owner, { type: "save-franchise", value: { ...franchiseInput, ownerId } });
  assert.ok(state.franchises.some((f) => f.name === "MOBFIXO TEST STORE"));
  assert.equal(state.franchises.find((f) => f.name === "MOBFIXO TEST STORE")?.status, "Active");
  assert.throws(() => commit(state, { type: "delete-owner", id: ownerId }), /before removing/);
});
test("franchise validation and edit keep linked orders aligned", () => {
  let state = initial();
  const owner = commit(state, { type: "save-owner", value: ownerInput });
  const ownerId = owner.owners[0].id;
  assert.throws(() => commit(owner, { type: "save-franchise", value: { ...franchiseInput, ownerId, maxDiscount: 101 } }), /discount/);
  assert.throws(() => commit(owner, { type: "save-franchise", value: { ...franchiseInput, ownerId, gst: "BAD" } }), /GST/);
  assert.throws(() => commit(owner, { type: "save-franchise", value: { ...franchiseInput, ownerId, name: "mobfixo dwarka" } }), /already exists/);
  state = commit(owner, { type: "save-franchise", value: { ...franchiseInput, ownerId } });
  const created = state.franchises.find((f) => f.name === "MOBFIXO TEST STORE")!;
  state = commit(state, { type: "save-franchise", id: created.id, value: { ...franchiseInput, ownerId, name: "MOBFIXO RENAMED", managerName: "New Manager" } });
  assert.equal(state.franchises.find((f) => f.id === created.id)?.managerName, "New Manager");
});
test("disabling a franchise blocks new stock actions and pending requests must be resolved", () => {
  let state = pending();
  const id = state.requests[0].id;
  assert.throws(() => commit(state, { type: "set-franchise-status", id: "dwarka", status: "Disabled" }), /pending stock requests/);
  state = commit(state, { type: "review-stock", id, approve: false, verified: false, note: "Incorrect bill" });
  state = commit(state, { type: "set-franchise-status", id: "dwarka", status: "Disabled" });
  assert.throws(() => commit(state, { type: "request-stock", value: { ...request, billNumber: "INV-DISABLED" } }), /not active/);
  assert.throws(() => commit(state, { type: "sell-parts", value: { storeId: "dwarka", billNumber: "S-X", soldOn: DATE, lines: [{ partId: "display-13", quantity: 1, unitPaise: 100 }] } }), /not active/);
});
test("owner passwords are hashed and verified; seeded demo login is explicit", async () => {
  const derived = await hashPassword("owner-password-123");
  assert.ok(derived.passwordHash.length > 20 && derived.passwordSalt.length > 10);
  const owner = { ...SEED_OWNERS[0], passwordHash: derived.passwordHash, passwordSalt: derived.passwordSalt };
  assert.equal(await verifyPassword("owner-password-123", owner), true);
  assert.equal(await verifyPassword("wrong-password", owner), false);
  assert.equal(await verifyPassword("owner2026", SEED_OWNERS[0]), true);
  assert.equal(await verifyPassword("anything", { ...SEED_OWNERS[0], passwordHash: "seed-demo" }), false);
  assert.equal(await verifyPassword("owner2026", { ...SEED_OWNERS[0], passwordHash: "seed-demo" }), true);
  await assert.rejects(() => hashPassword("short"));
});
