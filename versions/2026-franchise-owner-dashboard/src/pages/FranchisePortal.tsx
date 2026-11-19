import { useState, type FormEvent } from "react";
import { Link } from "@/Router";
import { useWorkshop } from "@/lib/workshop/storage";
import {
  findOwnerByEmail, ownerFranchises, readFranchiseSession, verifyPassword, writeFranchiseSession,
  type FranchiseSession,
} from "@/lib/workshop/auth";
import {
  displayDate, lineTotal, money, stockFor, today, type Attachment, type Franchise, type FranchiseInput,
} from "@/lib/workshop/domain";
import { downloadAttachment } from "@/lib/workshop/files";
import SpareParts from "@/components/admin/SpareParts";
import Technicians from "@/components/admin/Technicians";
import { Feedback, Field, FileUpload, LocalNote, StatusBadge, useOperation, WorkspaceLoading } from "@/components/admin/WorkshopUI";

const TABS = [
  ["overview", "Overview"],
  ["stock", "Stock & Sales"],
  ["technicians", "Technicians"],
  ["warranty", "Warranty"],
  ["profile", "Store profile"],
] as const;

function PortalShell({ children, store }: { children: React.ReactNode; store?: Franchise }) {
  return <div className="workshop-module wm-public">
    <nav className="wm-public-nav">
      <Link href="/" className="wm-public-brand">Mob<span>Fixo</span></Link>
      <div className="wm-actions">
        {store && <span className="wm-help" style={{ margin: 0 }}>{store.name}</span>}
        {store && <Link href="/warranty" className="wm-btn wm-btn-secondary">Customer warranty</Link>}
        <Link href="/admin" className="wm-btn wm-btn-secondary">Admin</Link>
      </div>
    </nav>
    {children}
  </div>;
}

function Login() {
  const { state, loading } = useWorkshop();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [candidate, setCandidate] = useState<{ ownerId: string; stores: Franchise[] } | null>(null);
  const [storeId, setStoreId] = useState("");
  const [error] = useState("");
  const { busy, run } = useOperation();
  const enter = (session: FranchiseSession) => {
    writeFranchiseSession(session);
    window.location.hash = "/franchise";
    window.location.reload();
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await run(async () => {
      if (!state) throw new Error("Workshop data is still loading.");
      const owner = findOwnerByEmail(state, email);
      if (!owner) throw new Error("No franchise owner uses this email.");
      if (!(await verifyPassword(password, owner))) throw new Error("Email or password is incorrect.");
      const stores = ownerFranchises(state, owner.id).filter((f) => f.status === "Active");
      if (!stores.length) throw new Error("This owner has no active franchise. Contact the admin.");
      if (stores.length === 1) { enter({ ownerId: owner.id, storeId: stores[0].id }); return; }
      setCandidate({ ownerId: owner.id, stores });
      setStoreId(stores[0].id);
    });
  };
  if (loading) return <WorkspaceLoading />;
  return <PortalShell>
    <main className="wm-public-content" style={{ maxWidth: 560 }}>
      <header>
        <span className="wm-eyebrow">Franchise owner login</span>
        <h1>Your store.<br />Its own dashboard.</h1>
        <p>Owners sign in with the email and password created by the admin. Stock requests, sales, technicians and warranty records stay limited to that store.</p>
      </header>
      <section className="wm-form">
        {candidate ? <>
          <h3>Select a franchise</h3>
          <p className="wm-help">This owner has more than one active franchise.</p>
          <Field label="Franchise store"><select value={storeId} onChange={(e) => setStoreId(e.target.value)}>{candidate.stores.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select></Field>
          <div className="wm-actions"><button className="wm-btn" onClick={() => enter({ ownerId: candidate.ownerId, storeId })}>Continue to dashboard</button></div>
        </> : <form onSubmit={submit}>
          <h3>Owner sign in</h3>
          <div className="wm-fields" style={{ gridTemplateColumns: "1fr" }}>
            <Field label="Owner email"><input required type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
            <Field label="Password"><input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
          </div>
          <Feedback notice={error ? { tone: "error", text: error } : null} />
          <button className="wm-btn" disabled={busy}>{busy ? "Signing in..." : "Sign in to franchise"}</button>
          <div className="wm-banner wm-banner-info" style={{ marginTop: 20 }}>
            <strong>Demo owner:</strong> owner@mobfixo.in / owner2026<br />
            <span className="wm-help">Seeded demo only. Admin-added owner passwords are PBKDF2 hashed. Browser-local demo, not production authentication.</span>
          </div>
        </form>}
        <Feedback notice={error ? { tone: "error", text: error } : null} />
      </section>
    </main>
  </PortalShell>;
}

function Overview({ store }: { store: Franchise }) {
  const { state } = useWorkshop();
  if (!state) return null;
  const units = state.parts.reduce((n, p) => n + stockFor(state, store.id, p.id), 0);
  const pending = state.requests.filter((r) => r.storeId === store.id && r.status === "Pending").length;
  const month = today().slice(0, 7);
  const sales = state.sales.filter((s) => s.storeId === store.id && s.soldOn.startsWith(month));
  const staff = state.technicians.filter((t) => t.storeId === store.id && t.active).length;
  const claims = state.claims.filter((c) => state.bills.find((b) => b.id === c.billId)?.storeId === store.id && c.status === "Pending").length;
  const movements = state.movements.filter((m) => m.storeId === store.id).slice(-6).reverse();
  return <>
    <div className="wm-summary">
      <div><span>Units in stock</span><strong>{units}</strong><small>{state.parts.length} part types</small></div>
      <div><span>Pending inward</span><strong>{pending}</strong><small>Awaiting admin bill check</small></div>
      <div><span>Sales this month</span><strong>{money(sales.reduce((n, s) => n + lineTotal(s.lines), 0))}</strong><small>{sales.reduce((n, s) => n + s.lines.reduce((q, l) => q + l.quantity, 0), 0)} pieces sold</small></div>
    </div>
    <div className="wm-fields" style={{ marginTop: 4 }}>
      <div className="wm-form"><h3>Store details</h3>
        <dl className="wm-detail-grid">
          <div><dt>Franchise ID</dt><dd>{store.id}</dd></div>
          <div><dt>Owner</dt><dd>{state.owners.find((o) => o.id === store.ownerId)?.name}</dd></div>
          <div><dt>Manager</dt><dd>{store.managerName}</dd></div>
          <div><dt>Status</dt><dd><StatusBadge status={store.status} /></dd></div>
          <div><dt>City</dt><dd>{store.city}</dd></div>
          <div><dt>Contact</dt><dd>{store.contact}</dd></div>
          <div><dt>GST</dt><dd>{store.gst || "Not provided"}</dd></div>
          <div><dt>Max discount</dt><dd>{store.maxDiscount}%</dd></div>
        </dl>
        <p className="wm-help">{store.address}</p>
        {store.image && <button className="wm-text-btn" onClick={() => downloadAttachment(store.image!)}>Download store image</button>}
      </div>
      <div className="wm-form"><h3>Store snapshot</h3>
        <div className="wm-summary" style={{ gridTemplateColumns: "1fr 1fr", margin: 0 }}>
          <div><span>Active technicians</span><strong>{staff}</strong></div>
          <div><span>Pending claims</span><strong>{claims}</strong></div>
        </div>
        <h3 style={{ marginTop: 24 }}>Recent stock movement</h3>
        {movements.length ? <div className="wm-table-scroll"><table className="wm-table" style={{ minWidth: 380 }}><tbody>
          {movements.map((m) => <tr key={m.id}><td>{state.parts.find((p) => p.id === m.partId)?.sku}</td><td>{m.kind}</td><td className="wm-numeric">{m.delta > 0 ? "+" : ""}{m.delta}</td><td>{new Date(m.at).toLocaleDateString("en-IN")}</td></tr>)}
        </tbody></table></div> : <p className="wm-help">No movements yet. Request stock from the admin.</p>}
      </div>
    </div>
  </>;
}

function WarrantyDirectory({ store }: { store: Franchise }) {
  const { state } = useWorkshop();
  if (!state) return null;
  const bills = state.bills.filter((b) => b.storeId === store.id);
  const claims = state.claims.filter((c) => bills.some((b) => b.id === c.billId));
  return <>
    <div className="wm-banner wm-banner-info">Warranty decisions are made by an admin. Franchise owners can view their store's claims only.</div>
    {claims.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Claim</th><th>Bill / order</th><th>Customer</th><th>Submitted</th><th>Status</th><th>Admin note</th></tr></thead><tbody>
      {claims.map((c) => { const bill = bills.find((b) => b.id === c.billId); return <tr key={c.id}><td><strong>{c.id}</strong></td><td>{c.billId}<small>{bill?.orderId}</small></td><td>{c.customer}<small>{c.phone}</small></td><td>{displayDate(c.submittedAt.slice(0, 10))}</td><td><StatusBadge status={c.status} /></td><td>{c.reviewNote || "Awaiting admin review"}</td></tr>; })}
    </tbody></table></div> : <div className="wm-empty">No warranty claims for this store.</div>}
    <h3>Repair bills</h3>
    {bills.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Bill</th><th>Order</th><th>Service</th><th>Service date</th><th>Warranty</th><th>Amount</th></tr></thead><tbody>
      {bills.map((b) => <tr key={b.id}><td>{b.id}</td><td>{b.orderId}</td><td>{b.service}</td><td>{displayDate(b.serviceDate)}</td><td>{b.warrantyDays} days<small>{b.status}</small></td><td>{money(b.amountPaise)}</td></tr>)}
    </tbody></table></div> : <div className="wm-empty">No repair bills for this store yet. Delivering an order creates its bill.</div>}
  </>;
}

function Profile({ store }: { store: Franchise }) {
  const { dispatch } = useWorkshop();
  const [form, setForm] = useState({
    managerName: store.managerName, storeEmail: store.storeEmail, location: store.location, city: store.city,
    contact: store.contact, faceNumber: store.faceNumber, maxDiscount: String(store.maxDiscount),
    address: store.address, description: store.description,
  });
  const [image, setImage] = useState<Attachment | undefined>(store.image);
  const { busy, notice, run } = useOperation();
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await run(async () => {
      const value: FranchiseInput = {
        ownerId: store.ownerId, name: store.name, gst: store.gst, ...form,
        maxDiscount: Number(form.maxDiscount), image,
      };
      return dispatch({ type: "save-franchise", id: store.id, value });
    }, "Store details updated. Admin view and this dashboard are in sync.");
  };
  return <form className="wm-form" onSubmit={submit}>
    <h3>Edit store details</h3>
    <p className="wm-help">Franchise name, GST and owner are changed by the admin. You can keep the day-to-day store details current.</p>
    <div className="wm-fields">
      <Field label="Store manager name"><input required value={form.managerName} onChange={(e) => setForm({ ...form, managerName: e.target.value })} /></Field>
      <Field label="Store email"><input type="email" value={form.storeEmail} onChange={(e) => setForm({ ...form, storeEmail: e.target.value })} /></Field>
      <Field label="Store location"><input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></Field>
      <Field label="City"><input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></Field>
      <Field label="Store contact"><input required type="tel" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></Field>
      <Field label="Face number"><input value={form.faceNumber} onChange={(e) => setForm({ ...form, faceNumber: e.target.value })} /></Field>
      <Field label="Max discount (%)"><input required type="number" min="0" max="100" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} /></Field>
      <div className="wm-span-all"><Field label="Store address"><textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field></div>
      <div className="wm-span-all"><Field label="Store description"><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field></div>
    </div>
    <FileUpload label="Store image" imagesOnly value={image} onChange={setImage} />
    <Feedback notice={notice} />
    <button className="wm-btn" disabled={busy}>{busy ? "Saving..." : "Save store details"}</button>
  </form>;
}

function Dashboard({ session }: { session: FranchiseSession }) {
  const { state, loading } = useWorkshop();
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("overview");
  if (loading) return <WorkspaceLoading />;
  if (!state) return <WorkspaceLoading />;
  const owner = state.owners.find((o) => o.id === session.ownerId);
  const store = state.franchises.find((f) => f.id === session.storeId && f.ownerId === session.ownerId);
  if (!owner || !store) {
    return <PortalShell><main className="wm-public-content"><div className="wm-banner wm-banner-error" role="alert">This franchise is no longer available. Sign in again or contact the admin.</div><button className="wm-btn" onClick={() => { writeFranchiseSession(null); window.location.reload(); }}>Back to sign in</button></main></PortalShell>;
  }
  if (store.status !== "Active") {
    return <PortalShell store={store}><main className="wm-public-content"><div className="wm-banner wm-banner-error" role="alert">This franchise is disabled. Stock and sales actions are blocked by the admin.</div><button className="wm-btn" onClick={() => { writeFranchiseSession(null); window.location.reload(); }}>Sign out</button></main></PortalShell>;
  }
  const otherStores = ownerFranchises(state, owner.id).filter((f) => f.status === "Active");
  return <PortalShell store={store}>
    <main className="wm-public-content">
      <header className="wm-portal-head">
        <div><span className="wm-eyebrow">Franchise workspace</span><h1>{store.name}</h1><p>{owner.name} · {store.city} · <StatusBadge status={store.status} /></p></div>
        <div className="wm-actions">
          {otherStores.length > 1 && <Field label="Switch store"><select value={store.id} onChange={(e) => { writeFranchiseSession({ ownerId: owner.id, storeId: e.target.value }); window.location.reload(); }}>{otherStores.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</select></Field>}
          <button className="wm-btn wm-btn-secondary" onClick={() => { writeFranchiseSession(null); window.location.reload(); }}>Sign out</button>
        </div>
      </header>
      <div className="wm-franchise-tabs" role="tablist" aria-label="Franchise dashboard">
        {TABS.map(([id, label]) => <button key={id} role="tab" aria-selected={tab === id} onClick={() => { setTab(id); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{label}</button>)}
      </div>
      {tab === "overview" && <Overview store={store} />}
      {tab === "stock" && <SpareParts lockedStore={store.id} franchiseMode />}
      {tab === "technicians" && <Technicians lockedStore={store.id} />}
      {tab === "warranty" && <WarrantyDirectory store={store} />}
      {tab === "profile" && <Profile store={store} />}
      <LocalNote files />
    </main>
  </PortalShell>;
}

export default function FranchisePortal() {
  const { state } = useWorkshop();
  const [session] = useState<FranchiseSession | null>(() => readFranchiseSession());
  if (!session) return <Login />;
  if (!state) return <WorkspaceLoading />;
  return <Dashboard session={session} />;
}
