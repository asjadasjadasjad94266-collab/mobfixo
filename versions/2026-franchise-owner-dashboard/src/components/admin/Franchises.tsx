import { useState, type FormEvent } from "react";
import { useWorkshop } from "@/lib/workshop/storage";
import { hashPassword } from "@/lib/workshop/auth";
import { type Attachment, type Franchise, type FranchiseInput, type OwnerInput, type StoreOwner } from "@/lib/workshop/domain";
import { Empty, Feedback, Field, FileUpload, LocalNote, Modal, SectionHeading, StatusBadge, useOperation, WorkspaceLoading, type WorkspaceProps } from "./WorkshopUI";

type View = "owners" | "new" | "list";
const emptyOwner = { name: "", phone: "", email: "", address: "", password: "" };
const emptyStore = {
  ownerId: "", name: "", managerName: "", storeEmail: "", location: "", city: "", gst: "",
  contact: "", faceNumber: "", maxDiscount: "10", address: "", description: "",
};

function OwnerForm({ owner, onDone }: { owner?: StoreOwner; onDone: (id: string) => void }) {
  const { state, dispatch } = useWorkshop();
  const [form, setForm] = useState(owner ? { name: owner.name, phone: owner.phone, email: owner.email, address: owner.address, password: "" } : emptyOwner);
  const [consent, setConsent] = useState(false);
  const { busy, notice, run } = useOperation();
  if (!state) return null;
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const id = await run(async () => {
      if (!consent) throw new Error("Confirm the owner's permission to store these demo details.");
      if (!owner && form.password.length < 8) throw new Error("Set an owner password of at least 8 characters.");
      if (owner && form.password && form.password.length < 8) throw new Error("The new password must be at least 8 characters.");
      const derived = form.password ? await hashPassword(form.password) : { passwordHash: "", passwordSalt: "" };
      const value: OwnerInput = { name: form.name, email: form.email, phone: form.phone, address: form.address, ...derived };
      const next = await dispatch({ type: "save-owner", id: owner?.id, value });
      return (owner?.id ?? next.owners[0].id);
    }, owner ? "Owner details updated. Existing password kept unless replaced." : "Owner added. They can sign in to the franchise portal.");
    if (id) onDone(id);
  };
  return <form className="wm-form" onSubmit={submit}>
    <div className="wm-fields">
      <Field label="Owner name"><input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
      <Field label="Contact"><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
      <Field label="Email"><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
      <Field label={owner ? "New password (optional)" : "Password"} hint={owner ? "Leave blank to keep the current password." : "At least 8 characters. PBKDF2 hashed — never shown again."}>
        <input type="password" required={!owner} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      </Field>
      <div className="wm-span-all"><Field label="Address"><textarea required minLength={5} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field></div>
    </div>
    <label className="wm-check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />The owner has agreed to these sample details and understands this is a browser-local demo.</label>
    <Feedback notice={notice} />
    <div className="wm-actions"><button className="wm-btn" disabled={busy}>{busy ? "Saving..." : owner ? "Update owner" : "Submit owner"}</button>{onDone && <button type="button" className="wm-btn wm-btn-secondary" onClick={() => onDone(owner?.id ?? "")}>Cancel</button>}</div>
  </form>;
}

function FranchiseForm({ franchise, initialOwnerId, onDone, onAddOwner }: { franchise?: Franchise; initialOwnerId?: string; onDone: () => void; onAddOwner: () => void }) {
  const { state, dispatch } = useWorkshop();
  const [form, setForm] = useState(() => franchise ? {
    ownerId: franchise.ownerId, name: franchise.name, managerName: franchise.managerName, storeEmail: franchise.storeEmail,
    location: franchise.location, city: franchise.city, gst: franchise.gst, contact: franchise.contact,
    faceNumber: franchise.faceNumber, maxDiscount: String(franchise.maxDiscount), address: franchise.address,
    description: franchise.description,
  } : { ...emptyStore, ownerId: initialOwnerId ?? "" });
  const [image, setImage] = useState<Attachment | undefined>(franchise?.image);
  const [consent, setConsent] = useState(false);
  const { busy, notice, run } = useOperation();
  if (!state) return null;
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await run(async () => {
      if (!consent) throw new Error("Confirm these franchise details are approved for this demo.");
      const value: FranchiseInput = {
        ownerId: form.ownerId, name: form.name, managerName: form.managerName, storeEmail: form.storeEmail,
        location: form.location, city: form.city, gst: form.gst, contact: form.contact,
        faceNumber: form.faceNumber, maxDiscount: Number(form.maxDiscount), address: form.address,
        description: form.description, image,
      };
      return dispatch({ type: "save-franchise", id: franchise?.id, value });
    }, franchise ? "Franchise details updated." : "Franchise created. The owner can now sign in to its separate dashboard.");
    if (ok) onDone();
  };
  return <form className="wm-form" onSubmit={submit}>
    <div className="wm-fields">
      <div className="wm-field">
        <label htmlFor="franchise-owner">Store Owner Name</label>
        <span className="wm-owner-pick">
          <select id="franchise-owner" required value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
            <option value="">Select Owner</option>
            {state.owners.map((o) => <option key={o.id} value={o.id}>{o.name} / {o.email}</option>)}
          </select>
          <button type="button" className="wm-btn wm-btn-small" onClick={onAddOwner}>Add Owner</button>
        </span>
        <small>Add a store owner first if the list is empty.</small>
      </div>
      <Field label="Store Manager Name"><input required value={form.managerName} onChange={(e) => setForm({ ...form, managerName: e.target.value })} placeholder="Enter store manager name here!" /></Field>
      <Field label="Store Email"><input type="email" value={form.storeEmail} onChange={(e) => setForm({ ...form, storeEmail: e.target.value })} placeholder="Enter email ID here!" /></Field>
      <Field label="Store Name"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter store name here!" /></Field>
      <Field label="Store Location"><input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Enter store location here!" /></Field>
      <Field label="City"><input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Enter name of the city here!" /></Field>
      <Field label="GST Number" hint="15 letters/digits, optional in this demo."><input value={form.gst} onChange={(e) => setForm({ ...form, gst: e.target.value })} placeholder="Enter store GST number here!" maxLength={15} /></Field>
      <Field label="Store Contact"><input required type="tel" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="Enter store contact number here!" /></Field>
      <Field label="Face Number"><input value={form.faceNumber} onChange={(e) => setForm({ ...form, faceNumber: e.target.value })} placeholder="Enter face contact number here!" /></Field>
      <Field label="Store Max Discount in Percent"><input required type="number" min="0" max="100" step="1" value={form.maxDiscount} onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })} placeholder="Enter max discount (in percent)" /></Field>
      <div className="wm-span-all"><Field label="Store Address"><textarea required minLength={5} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Enter complete address of store" /></Field></div>
      <div className="wm-span-all"><Field label="Store Description"><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Store description" /></Field></div>
    </div>
    <FileUpload label="Store image" imagesOnly value={image} onChange={setImage} />
    <label className="wm-check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />These sample franchise details are approved and may be stored in this browser.</label>
    <Feedback notice={notice} />
    <div className="wm-actions"><button className="wm-btn" disabled={busy}>{busy ? "Saving..." : franchise ? "Update franchise" : "Create franchise"}</button><button type="button" className="wm-btn wm-btn-secondary" onClick={onDone}>Cancel</button></div>
    <LocalNote files />
  </form>;
}

function FranchiseContent({ state, dispatch }: WorkspaceProps) {
  const [view, setView] = useState<View>("list");
  const [ownerEdit, setOwnerEdit] = useState<string | null>(null);
  const [ownerCreate, setOwnerCreate] = useState(false);
  const [franchiseEdit, setFranchiseEdit] = useState<string | "new" | null>(null);
  const [preferredOwner, setPreferredOwner] = useState("");
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const owners = state.owners.filter((o) => `${o.name} ${o.email} ${o.phone}`.toLowerCase().includes(query.toLowerCase()));
  const franchises = state.franchises.filter((f) => `${f.name} ${f.city} ${f.ownerId} ${f.managerName}`.toLowerCase().includes(query.toLowerCase()));
  const editingFranchise = franchiseEdit && franchiseEdit !== "new" ? state.franchises.find((f) => f.id === franchiseEdit) : undefined;
  const deletingOwner = state.owners.find((o) => o.id === deleting);
  const ownerName = (id: string) => state.owners.find((o) => o.id === id)?.name ?? "Owner missing";
  const flash = (text: string) => { setNotice(text); window.setTimeout(() => setNotice(null), 2600); };
  const closeFranchise = () => { setFranchiseEdit(null); setOwnerCreate(false); };
  return <div className="workshop-module">
    <SectionHeading title="Franchise" description="Add an owner first, then create the franchise. Each owner gets a separate store dashboard."
      action={<div className="wm-tabs" style={{ margin: 0 }}>
        <button aria-selected={view === "owners"} onClick={() => setView("owners")}>Store Owner List</button>
        <button aria-selected={view === "new"} onClick={() => { setView("new"); setFranchiseEdit("new"); setOwnerCreate(false); }}>Add New Franchise</button>
        <button aria-selected={view === "list"} onClick={() => { setView("list"); setFranchiseEdit(null); }}>Franchise List</button>
      </div>} />
    <Feedback notice={notice ? { tone: "success", text: notice } : null} />

    {view === "owners" && <>
      <div className="wm-toolbar"><h3>Store Owner List</h3><div className="wm-actions"><input className="wm-search" aria-label="Search store owners" placeholder="Search owner" value={query} onChange={(e) => setQuery(e.target.value)} /><button className="wm-btn" onClick={() => setOwnerCreate(true)}>Add New Store Owner</button></div></div>
      {owners.length ? <div className="wm-table-scroll"><table className="wm-table"><thead><tr><th>Sl no.</th><th>Name</th><th>Email</th><th>Contact</th><th>Address</th><th>Franchise</th><th>Action</th></tr></thead><tbody>
        {owners.map((o, i) => { const linked = state.franchises.filter((f) => f.ownerId === o.id); return <tr key={o.id}><td>{i + 1}</td><td><strong>{o.name}</strong>{o.passwordHash === "seed-demo" && <small>Demo owner login</small>}</td><td>{o.email}<small>{o.phone}</small></td><td>{o.phone}</td><td style={{ maxWidth: 260 }}>{o.address}</td><td>{linked.length ? linked.map((f) => f.name).join(", ") : "Not assigned"}</td><td><div className="wm-actions"><button className="wm-btn wm-btn-secondary wm-btn-small" onClick={() => setOwnerEdit(o.id)}>Edit</button><button className="wm-btn wm-btn-danger wm-btn-small" onClick={() => setDeleting(o.id)}>Delete</button></div></td></tr>; })}
      </tbody></table></div> : <Empty>No owners match this search. Add a new store owner first.</Empty>}
      {ownerCreate && <Modal title="Add New Store Owner" onClose={() => setOwnerCreate(false)}><OwnerForm onDone={(id) => { setOwnerCreate(false); if (id) { flash("Owner added and selected for the franchise form."); setPreferredOwner(id); setView("new"); setFranchiseEdit("new"); } }} /></Modal>}
      {ownerEdit && <Modal title="Edit store owner" onClose={() => setOwnerEdit(null)}><OwnerForm owner={state.owners.find((o) => o.id === ownerEdit)} onDone={() => { setOwnerEdit(null); flash("Owner details updated."); }} /></Modal>}
      {deletingOwner && <Modal title="Delete store owner?" onClose={() => setDeleting(null)}>
        <p>Remove <strong>{deletingOwner.name}</strong>? Owners linked to a franchise must be unassigned first by editing or deleting that franchise.</p>
        <Feedback notice={null} />
        <div className="wm-actions"><button className="wm-btn wm-btn-secondary" onClick={() => setDeleting(null)}>Cancel</button><button className="wm-btn wm-btn-danger" onClick={async () => { try { await dispatch({ type: "delete-owner", id: deletingOwner.id }); flash("Owner deleted."); setDeleting(null); } catch (e) { alert(e instanceof Error ? e.message : "Owner could not be deleted."); } }}>Delete owner</button></div>
      </Modal>}
      {state.franchises.length === 0 && <div className="wm-banner wm-banner-info">After adding an owner, create the first franchise. Franchise dashboards use the owner's email and password.</div>}
    </>}

    {view === "new" && <>
      <div className="wm-actions" style={{ marginBottom: 16 }}><button className="wm-btn wm-btn-secondary" onClick={() => { setView("list"); closeFranchise(); }}>← Franchise List</button><button className="wm-btn" onClick={() => { setFranchiseEdit("new"); setOwnerCreate(false); }}>New Franchise Form</button></div>
      <div className="wm-banner wm-banner-info">Use this option to add franchise data. First select an owner or use <strong>Add Owner</strong> without leaving this form.</div>
      <FranchiseForm franchise={editingFranchise} initialOwnerId={preferredOwner} onDone={() => { closeFranchise(); setView("list"); setPreferredOwner(""); flash(editingFranchise ? "Franchise updated." : "Franchise created."); }} onAddOwner={() => setOwnerCreate(true)} />
      {ownerCreate && <Modal title="Add New Store Owner" onClose={() => setOwnerCreate(false)}><OwnerForm onDone={() => { setOwnerCreate(false); flash("Owner added. Select them in the owner dropdown, then create the franchise."); }} /></Modal>}
    </>}

    {view === "list" && <>
      <div className="wm-toolbar"><h3>Franchise List</h3><div className="wm-actions"><input className="wm-search" aria-label="Search franchises" placeholder="Search store, city or manager" value={query} onChange={(e) => setQuery(e.target.value)} /><button className="wm-btn" onClick={() => setOwnerCreate(true)}>Add New Store Owner</button><button className="wm-btn" onClick={() => { setView("new"); setFranchiseEdit("new"); }}>Add New Franchise</button></div></div>
      {ownerCreate && <Modal title="Add New Store Owner" onClose={() => setOwnerCreate(false)}><OwnerForm onDone={(id) => { setOwnerCreate(false); if (id) { setPreferredOwner(id); setView("new"); setFranchiseEdit("new"); flash("Owner added and selected. Complete the franchise form."); } }} /></Modal>}
      {franchises.length ? <div className="wm-table-scroll"><table className="wm-table" style={{ minWidth: 980 }}><thead><tr><th>Store ID</th><th>Store Name</th><th>Store Owner</th><th>Store Contact</th><th>Face Number</th><th>City</th><th>Store Person</th><th>Status</th><th>Actions</th></tr></thead><tbody>
        {franchises.map((f) => <tr key={f.id}><td><strong>{f.id}</strong></td><td>{f.name}<small>{f.address}</small></td><td>{ownerName(f.ownerId)}</td><td>{f.contact}</td><td>{f.faceNumber || "—"}</td><td>{f.city}</td><td>{f.managerName}</td><td><StatusBadge status={f.status} /></td><td><div className="wm-actions"><button className="wm-btn wm-btn-secondary wm-btn-small" onClick={() => { setView("new"); setFranchiseEdit(f.id); }}>Edit</button><button className={`wm-btn wm-btn-small ${f.status === "Active" ? "wm-btn-danger" : ""}`} onClick={async () => { try { await dispatch({ type: "set-franchise-status", id: f.id, status: f.status === "Active" ? "Disabled" : "Active" }); flash(f.status === "Active" ? "Franchise disabled. Owners can no longer create stock actions." : "Franchise enabled."); } catch (e) { alert(e instanceof Error ? e.message : "Status could not be changed."); } }}>{f.status === "Active" ? "Disable" : "Enable"}</button></div></td></tr>)}
      </tbody></table></div> : <Empty>No franchise yet. Select <strong>Add New Franchise</strong> and assign an owner.</Empty>}
      <div className="wm-banner wm-banner-info">Franchise owners sign in at <code>#/franchise</code>. Demo owner: owner@mobfixo.in / owner2026. Their dashboard only shows their own store.</div>
    </>}
    <LocalNote files />
  </div>;
}

export default function Franchises() {
  const { state, dispatch } = useWorkshop();
  if (!state) return <WorkspaceLoading />;
  return <FranchiseContent state={state} dispatch={dispatch} />;
}
