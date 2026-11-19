import { useState, type FormEvent } from "react";
import { Link } from "@/Router";
import { useWorkshop } from "@/lib/workshop/storage";
import { checkWarranty, displayDate, findBill, money, storeName, type Attachment, type ClaimPhotos } from "@/lib/workshop/domain";
import { Feedback, Field, FileUpload, LocalNote, StatusBadge, useOperation, WorkspaceLoading, type WorkspaceProps } from "@/components/admin/WorkshopUI";

function WarrantyForm({ state, dispatch }: WorkspaceProps) {
  const [query, setQuery] = useState("");
  const [comparedId, setComparedId] = useState("");
  const [compareError, setCompareError] = useState("");
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [remarks, setRemarks] = useState("");
  const [photos, setPhotos] = useState<Partial<ClaimPhotos>>({});
  const [consent, setConsent] = useState(false);
  const { busy, notice, run, setNotice } = useOperation();
  const bill = state.bills.find((b) => b.id === comparedId);
  const coverage = bill ? checkWarranty(bill) : null;
  const existing = bill ? state.claims.find((c) => c.billId === bill.id && c.status !== "Rejected") : null;
  const lastRejected = bill ? state.claims.find((c) => c.billId === bill.id && c.status === "Rejected") : null;

  const changeQuery = (value: string) => {
    setQuery(value); setComparedId(""); setCompareError(""); setNotice(null);
    setPhotos({}); setConsent(false);
  };
  const compare = (e: FormEvent) => {
    e.preventDefault(); setNotice(null);
    const match = findBill(state, query);
    if (!match) { setComparedId(""); setCompareError("No matching bill or order ID found. Check the ID printed on your invoice."); return; }
    setComparedId(match.id); setCompareError("");
  };
  const setPhoto = (key: keyof ClaimPhotos, file: Attachment | undefined) => setPhotos((prev) => ({ ...prev, [key]: file }));
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next = await run(async () => {
      if (!bill || !coverage?.eligible) throw new Error("Compare a valid, in-warranty bill first.");
      if (!consent) throw new Error("Confirm the declaration before submitting.");
      if (!photos.front || !photos.back || !photos.side) throw new Error("Upload all three photos: front, back and side.");
      return dispatch({ type: "submit-claim", value: {
        billId: bill.id, customer, phone, remarks,
        photos: { front: photos.front, back: photos.back, side: photos.side },
      } });
    });
    if (next) {
      setNotice({ tone: "success", text: `Claim ${next.claims[0].id} submitted for admin review. Eligibility is not a final approval.` });
      setPhotos({}); setRemarks(""); setConsent(false);
    }
  };
  return <>
    <section className="wm-form">
      <h3>1. Compare your bill</h3>
      <form onSubmit={compare} className="wm-compare">
        <Field label="Bill / Order ID" hint="The service and warranty dates come from the saved bill, not a date entered by you.">
          <input required value={query} onChange={(e) => changeQuery(e.target.value)} placeholder="Enter the ID on your invoice" autoComplete="off" maxLength={80} />
        </Field>
        <button className="wm-btn" type="submit">Compare ID</button>
      </form>
      <div className="wm-demo-ids">
        <button type="button" className="wm-text-btn" onClick={() => changeQuery("MF-DEMO-IN")}>Try covered demo bill</button>
        <button type="button" className="wm-text-btn" onClick={() => changeQuery("MF-DEMO-OUT")}>Try expired demo bill</button>
      </div>
      {compareError && <Feedback notice={{ tone: "error", text: compareError }} />}
    </section>

    {bill && coverage && <>
      <section className={`wm-coverage ${coverage.eligible ? "" : "is-expired"}`} aria-label="Warranty check result" aria-live="polite">
        <span className="wm-eyebrow">ID matched / {bill.id}</span>
        <h3>{coverage.label}</h3>
        <p className="wm-help">{coverage.eligible ? `${coverage.daysLeft} days remaining. Coverage includes the expiry date. Admin will check the bill and device condition before confirming.` : "This bill cannot be submitted as an in-warranty claim. Please contact the store about a paid repair."}</p>
        <dl className="wm-detail-grid">
          <div><dt>Order / device</dt><dd>{bill.orderId} / {bill.device}</dd></div>
          <div><dt>Service on bill</dt><dd>{bill.service}</dd></div>
          <div><dt>Service date</dt><dd>{displayDate(bill.serviceDate)}</dd></div>
          <div><dt>Warranty expires</dt><dd>{displayDate(coverage.expires)} ({bill.warrantyDays} days)</dd></div>
          <div><dt>Charges paid</dt><dd>{money(bill.amountPaise)}</dd></div>
          <div><dt>Service store</dt><dd>{storeName(state, bill.storeId)}</dd></div>
        </dl>
      </section>
      <Feedback notice={notice} />
      {existing ? <section className="wm-form" aria-live="polite">
        <div className="wm-heading"><div><h3>Your claim / {existing.id}</h3><p>Submitted {displayDate(existing.submittedAt.slice(0, 10))}</p></div><StatusBadge status={existing.status} /></div>
        <p>{existing.reviewNote || "The admin has received your bill reference and photos. Awaiting review."}</p>
        <p className="wm-help">Keep this reference. Comparing the same bill here will show its latest review status in this browser.</p>
      </section> : coverage.eligible && <form className="wm-form" onSubmit={submit}>
        <h3>2. Tell us what happened</h3>
        {lastRejected && <Feedback notice={{ tone: "info", text: `Previous claim rejected: ${lastRejected.reviewNote}. You can submit a corrected claim with new photos.` }} />}
        <div className="wm-fields">
          <Field label="Your name"><input required minLength={2} maxLength={100} value={customer} onChange={(e) => setCustomer(e.target.value)} autoComplete="name" /></Field>
          <Field label="Contact number"><input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="10-digit mobile number" maxLength={18} /></Field>
          <div className="wm-span-all"><Field label="Issue / damage description"><textarea required minLength={10} maxLength={2000} value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Describe the fault and any visible damage." /></Field></div>
        </div>
        <hr className="wm-divider" />
        <h3>3. Upload device photos</h3>
        <p className="wm-help">All three views are required. Use clear sample photos without personal information. JPG, PNG or WebP, maximum 2 MB each.</p>
        <div className="wm-upload-grid">
          <FileUpload label="Front photo" required imagesOnly value={photos.front} onChange={(f) => setPhoto("front", f)} />
          <FileUpload label="Back photo" required imagesOnly value={photos.back} onChange={(f) => setPhoto("back", f)} />
          <FileUpload label="Side photo" required imagesOnly value={photos.side} onChange={(f) => setPhoto("side", f)} />
        </div>
        <label className="wm-check"><input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />I confirm the bill and device match, have disclosed visible damage, and am using sample photos in this browser-local demo.</label>
        <button type="submit" className="wm-btn" disabled={busy}>{busy ? "Saving claim..." : "Submit warranty claim"}</button>
      </form>}
    </>}
    <LocalNote files />
  </>;
}

export default function WarrantyPage() {
  const { state, dispatch } = useWorkshop();
  return <div className="workshop-module wm-public">
    <nav className="wm-public-nav"><Link href="/" className="wm-public-brand">Mob<span>Fixo</span></Link><Link href="/" className="wm-btn wm-btn-secondary">Back to website</Link></nav>
    <main className="wm-public-content">
      <header><span className="wm-eyebrow">Support / warranty</span><h1>Start with your bill.<br />We will check the rest.</h1><p>Compare your bill or order ID to check the repair warranty. If it is covered, send the front, back and side photos for an admin decision.</p></header>
      <div className="wm-banner wm-banner-info"><strong>Demo warranty portal.</strong> Only sample bills and data from this browser can be checked. Production verification and private uploads need a secure server.</div>
      {!state ? <WorkspaceLoading /> : <WarrantyForm state={state} dispatch={dispatch} />}
    </main>
  </div>;
}