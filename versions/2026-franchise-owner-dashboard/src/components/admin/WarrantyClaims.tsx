import { useState, type FormEvent } from "react";
import { Link } from "@/Router";
import { useWorkshop } from "@/lib/workshop/storage";
import { downloadArchive } from "@/lib/workshop/files";
import { checkWarranty, displayDate, money, storeName, today, toPaise, type WarrantyClaim } from "@/lib/workshop/domain";
import { AttachmentView, Empty, Feedback, Field, LocalNote, Modal, SectionHeading, StatusBadge, StoreSelect, useOperation, WorkspaceLoading, type WorkspaceProps } from "./WorkshopUI";

function ReviewClaim({ claim, state, dispatch, onClose }: WorkspaceProps & { claim: WarrantyClaim; onClose: () => void }) {
  const [note, setNote] = useState("");
  const [checked, setChecked] = useState(false);
  const { busy, notice, run } = useOperation();
  const bill = state.bills.find((b) => b.id === claim.billId);
  const coverage = bill ? checkWarranty(bill, claim.submittedAt.slice(0, 10)) : null;
  return <Modal title={`Warranty review / ${claim.id}`} onClose={onClose}>
    <div className="wm-actions"><StatusBadge status={claim.status} /><span>{claim.billId}</span></div>
    <dl className="wm-detail-grid">
      <div><dt>Customer</dt><dd>{claim.customer} / {claim.phone}</dd></div>
      <div><dt>Order ID</dt><dd>{bill?.orderId ?? "Bill unavailable"}</dd></div>
      <div><dt>Service / device</dt><dd>{bill?.service} / {bill?.device}</dd></div>
      <div><dt>Service date</dt><dd>{bill ? displayDate(bill.serviceDate) : "Unavailable"}</dd></div>
      <div><dt>Charges paid</dt><dd>{bill ? money(bill.amountPaise) : "Unavailable"}</dd></div>
      <div><dt>Claim submitted</dt><dd>{displayDate(claim.submittedAt.slice(0, 10))}</dd></div>
    </dl>
    <Feedback notice={{ tone: coverage?.eligible ? "success" : "error", text: coverage?.eligible ? `In warranty on the claim date. Bill coverage ends ${displayDate(coverage.expires)}. Damage and bill verification still require your decision.` : `Approval blocked: ${coverage?.label ?? "bill not found"}.` }} />
    <h3>Customer remarks</h3><p className="wm-help" style={{ whiteSpace: "pre-wrap", color: "#4b342e" }}>{claim.remarks}</p>
    <div className="wm-documents">
      <AttachmentView file={claim.photos.front} label="Front photo" />
      <AttachmentView file={claim.photos.back} label="Back photo" />
      <AttachmentView file={claim.photos.side} label="Side photo" />
    </div>
    <button className="wm-btn wm-btn-secondary" onClick={() => downloadArchive(claim.photos, claim.id)}>Download all images (.zip)</button>
    {claim.status === "Pending" ? <>
      <hr className="wm-divider" />
      <Field label="Admin note / rejection reason"><textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Explain your decision to the customer." maxLength={1500} /></Field>
      <label className="wm-check"><input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} />I checked the original bill and all three device photos for damage.</label>
      <Feedback notice={notice} />
      <div className="wm-actions">
        <button className="wm-btn" disabled={busy || !checked || !coverage?.eligible} onClick={() => void run(() => dispatch({ type: "review-claim", id: claim.id, approve: true, photosReviewed: checked, note }), "Warranty claim approved.")}>Confirm warranty claim</button>
        <button className="wm-btn wm-btn-danger" disabled={busy} onClick={() => void run(() => dispatch({ type: "review-claim", id: claim.id, approve: false, photosReviewed: checked, note }), "Warranty claim rejected.")}>Reject claim</button>
      </div>
    </> : <div className="wm-banner wm-banner-info"><strong>{claim.status}</strong> / {claim.reviewNote}<p className="wm-help">Reviewed {new Date(claim.reviewedAt!).toLocaleString("en-IN")}</p></div>}
  </Modal>;
}

function RegisterBill({ dispatch, onClose }: { dispatch: WorkspaceProps["dispatch"]; onClose: () => void }) {
  const [form, setForm] = useState({ id: "", orderId: "", storeId: "", device: "", service: "", serviceDate: today(), amount: "", warrantyDays: "90" });
  const [verified, setVerified] = useState(false);
  const { busy, notice, run } = useOperation();
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(async () => {
      if (!verified) throw new Error("Confirm that these details match a delivered, paid repair bill.");
      return dispatch({ type: "record-bill", value: { id: form.id.trim(), orderId: form.orderId.trim(), storeId: form.storeId, device: form.device, service: form.service, serviceDate: form.serviceDate, amountPaise: toPaise(form.amount), warrantyDays: Number(form.warrantyDays), status: "Delivered", source: "Demo" } });
    })) onClose();
  };
  return <Modal title="Register a repair bill" onClose={onClose}><form className="wm-form" onSubmit={submit}>
    <p className="wm-help">Use a sample invoice. Delivered orders also register their bills automatically. An existing bill's warranty start date cannot be reset.</p>
    <div className="wm-fields">
      {([['id', 'Bill ID'], ['orderId', 'Order ID'], ['device', 'Device / model'], ['service', 'Services taken']] as const).map(([key, label]) => <Field key={key} label={label}><input required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} maxLength={120} /></Field>)}
      <StoreSelect value={form.storeId} onChange={(storeId) => setForm({ ...form, storeId })} />
      <Field label="Service / delivery date"><input required type="date" max={today()} value={form.serviceDate} onChange={(e) => setForm({ ...form, serviceDate: e.target.value })} /></Field>
      <Field label="Charges paid (INR)"><input required inputMode="decimal" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} /></Field>
      <Field label="Warranty days"><input required type="number" min="0" max="730" step="1" value={form.warrantyDays} onChange={(e) => setForm({ ...form, warrantyDays: e.target.value })} /></Field>
    </div>
    <label className="wm-check"><input type="checkbox" required checked={verified} onChange={(e) => setVerified(e.target.checked)} />I verified these sample details against the paid repair bill.</label>
    <Feedback notice={notice} /><button className="wm-btn" disabled={busy}>Save repair bill</button>
  </form></Modal>;
}

function WarrantyContent({ state, dispatch }: WorkspaceProps) {
  const [tab, setTab] = useState("claims");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("");
  const [register, setRegister] = useState(false);
  const claim = state.claims.find((c) => c.id === active);
  const rows = state.claims.filter((c) => (filter === "All" || c.status === filter) && `${c.id} ${c.billId} ${c.customer} ${c.remarks}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="workshop-module">
    <SectionHeading title="Warranty Claims" description="Compare the bill and service date, inspect device photos, then confirm or reject the claim."
      action={<Link className="wm-btn wm-btn-secondary" href="/warranty">Open customer claim form</Link>} />
    <div className="wm-tabs" role="tablist" aria-label="Warranty views">
      <button role="tab" aria-selected={tab === "claims"} onClick={() => setTab("claims")}>Claims ({state.claims.length})</button>
      <button role="tab" aria-selected={tab === "bills"} onClick={() => setTab("bills")}>Repair bill register</button>
    </div>
    {tab === "claims" ? <>
      <div className="wm-toolbar"><Field label="Claim status"><select value={filter} onChange={(e) => setFilter(e.target.value)}>{["All", "Pending", "Approved", "Rejected"].map((s) => <option key={s}>{s}</option>)}</select></Field>
        <input className="wm-search" aria-label="Search warranty claims" placeholder="Claim ID, bill or customer" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {rows.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Order / bill</th><th>Services taken</th><th>Service date</th><th>Charges paid</th><th>Remarks</th><th>Status</th><th>Photos / review</th></tr></thead><tbody>
        {rows.map((c) => { const b = state.bills.find((x) => x.id === c.billId); return <tr key={c.id}><td><strong>{b?.orderId}</strong><small>{c.billId}</small><small>{c.customer}</small></td><td>{b?.service}</td><td>{b ? displayDate(b.serviceDate) : "Unavailable"}</td><td>{b ? money(b.amountPaise) : "Unavailable"}</td><td style={{ maxWidth: 220 }}>{c.remarks}</td><td><StatusBadge status={c.status} /></td><td><div className="wm-actions"><button className="wm-btn wm-btn-secondary wm-btn-small" onClick={() => setActive(c.id)}>{c.status === "Pending" ? "Review claim" : "View decision"}</button><button className="wm-text-btn" onClick={() => downloadArchive(c.photos, c.id)}>Download images</button></div></td></tr>; })}
      </tbody></table></div> : <Empty>No claims match this view. Customers can submit a claim using the public warranty form.</Empty>}
    </> : <>
      <div className="wm-toolbar"><h3>Verified repair bills</h3><button className="wm-btn" onClick={() => setRegister(true)}>+ Register bill</button></div>
      <p className="wm-help">Warranty starts on the service date saved here. Delivery in Manage Orders creates a bill once; repeat status changes do not restart coverage.</p>
      <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Bill / order</th><th>Store / device</th><th>Service</th><th>Service date</th><th>Warranty expiry</th><th>Amount</th></tr></thead><tbody>
        {state.bills.map((b) => { const check = checkWarranty(b); return <tr key={b.id}><td><strong>{b.id}</strong><small>{b.orderId} / {b.source}</small></td><td>{storeName(state, b.storeId)}<small>{b.device}</small></td><td>{b.service}</td><td>{displayDate(b.serviceDate)}</td><td>{displayDate(check.expires)}<small>{check.label}</small></td><td>{money(b.amountPaise)}</td></tr>; })}
      </tbody></table></div>
    </>}
    <LocalNote files />
    {claim && <ReviewClaim claim={claim} state={state} dispatch={dispatch} onClose={() => setActive("")} />}
    {register && <RegisterBill dispatch={dispatch} onClose={() => setRegister(false)} />}
  </div>;
}

export default function WarrantyClaims() {
  const { state, dispatch } = useWorkshop();
  if (!state) return <WorkspaceLoading />;
  return <WarrantyContent state={state} dispatch={dispatch} />;
}