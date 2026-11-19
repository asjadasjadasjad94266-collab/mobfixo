import { useRef, useState, type FormEvent } from "react";
import { useWorkshop } from "@/lib/workshop/storage";
import { displayDate, storeName, today, type Attachment, type TechnicianInput } from "@/lib/workshop/domain";
import { downloadArchive } from "@/lib/workshop/files";
import { AttachmentView, Empty, Feedback, Field, FileUpload, LocalNote, Modal, SectionHeading, StatusBadge, StoreSelect, useOperation, WorkspaceLoading, type WorkspaceProps } from "./WorkshopUI";

type DocumentKey = "photo" | "idFront" | "idBack" | "qualificationFront" | "qualificationBack";
const emptyForm = (lockedStore?: string) => ({ storeId: lockedStore ?? "", name: "", email: "", phone: "", address: "", role: "Repair technician", joinedOn: today(), active: true });

function TechnicianDirectory({ state, dispatch, lockedStore }: WorkspaceProps & { lockedStore?: string }) {
  const [query, setQuery] = useState("");
  const [storeFilterSel, setStoreFilter] = useState("");
  const storeFilter = lockedStore ?? storeFilterSel;
  const [form, setForm] = useState(() => emptyForm(lockedStore));
  const [documents, setDocuments] = useState<Partial<Record<DocumentKey, Attachment>>>({});
  const [editing, setEditing] = useState("");
  const [viewing, setViewing] = useState("");
  const [deleting, setDeleting] = useState("");
  const [consent, setConsent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { busy, notice, run, setNotice } = useOperation();
  const rows = state.technicians.filter((t) => (!storeFilter || t.storeId === storeFilter) && `${t.name} ${t.email} ${t.phone} ${t.role}`.toLowerCase().includes(query.trim().toLowerCase()));
  const viewed = state.technicians.find((t) => t.id === viewing);
  const deletion = state.technicians.find((t) => t.id === deleting);
  const reset = () => { setEditing(""); setForm(emptyForm(lockedStore)); setDocuments({}); setConsent(false); };
  const edit = (id: string) => {
    const t = state.technicians.find((x) => x.id === id);
    if (!t) return;
    setEditing(id); setForm({ storeId: lockedStore ?? t.storeId, name: t.name, email: t.email, phone: t.phone, address: t.address, role: t.role, joinedOn: t.joinedOn, active: t.active });
    setDocuments({ photo: t.photo, idFront: t.idFront, idBack: t.idBack, qualificationFront: t.qualificationFront, qualificationBack: t.qualificationBack });
    setConsent(false); setNotice(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const result = await run(async () => {
      if (!consent) throw new Error("Confirm you have permission to store these sample employee documents.");
      if (!documents.photo || !documents.idFront || !documents.idBack) throw new Error("Upload an employee photo and both sides of the ID document.");
      const value: TechnicianInput = { ...form, photo: documents.photo, idFront: documents.idFront, idBack: documents.idBack, qualificationFront: documents.qualificationFront, qualificationBack: documents.qualificationBack };
      return dispatch({ type: "save-technician", id: editing || undefined, value });
    }, editing ? "Employee details updated. Existing documents were kept unless replaced." : "Technician added to the selected store. No login account was created.");
    if (result) reset();
  };
  return <div className="workshop-module">
    <SectionHeading title="Manage Technicians" description="Employee records and documents, organised by store. No separate employee dashboard." />
    <div className="wm-toolbar">
      {!lockedStore && <Field label="Directory store"><select value={storeFilter} onChange={(e) => setStoreFilter(e.target.value)}><option value="">All stores</option>{state.franchises.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></Field>}
      <input className="wm-search" aria-label="Search technicians" placeholder="Search name, email or contact" value={query} onChange={(e) => setQuery(e.target.value)} />
    </div>
    {rows.length ? <div className="wm-table-scroll"><table className="wm-table" style={{ minWidth: 950 }}><thead><tr><th>Sl no.</th><th>Name</th><th>Contact</th><th>Store</th><th>Address</th><th>Documents</th><th>Status</th><th>Action</th></tr></thead><tbody>
      {rows.map((t, i) => <tr key={t.id}>
        <td>{i + 1}</td><td><strong>{t.name}</strong><small>{t.role}</small><small>{t.id}</small></td>
        <td>{t.email}<small>{t.phone}</small></td><td>{storeName(state, t.storeId)}</td><td style={{ maxWidth: 210 }}>{t.address}</td>
        <td><button type="button" className="wm-text-btn" onClick={() => setViewing(t.id)}>View {2 + Number(!!t.qualificationFront) + Number(!!t.qualificationBack)} documents + photo</button></td>
        <td><StatusBadge status={t.active ? "Active" : "Inactive"} /></td>
        <td><div className="wm-actions"><button className="wm-btn wm-btn-secondary wm-btn-small" onClick={() => edit(t.id)}>Edit</button><button className="wm-btn wm-btn-danger wm-btn-small" onClick={() => setDeleting(t.id)}>Delete</button></div></td>
      </tr>)}
    </tbody></table></div> : <Empty>{state.technicians.length ? "No employees match this search." : "No technicians added yet. Select a store in the form below to add your first employee."}</Empty>}
    <div className="wm-banner wm-banner-success">Use this option to add technician data. Employee records only: no passwords are collected, displayed or stored here.</div>
    <Feedback notice={notice} />
    <form ref={formRef} className="wm-form" onSubmit={submit} style={{ scrollMarginTop: 30 }}>
      <h3>{editing ? "Edit employee details" : "Add a technician"}</h3>
      {lockedStore ? <div className="wm-field"><span>Store</span><strong>{storeName(state, lockedStore)}</strong></div> : <StoreSelect value={form.storeId} onChange={(storeId) => setForm({ ...form, storeId })} />}
      {form.storeId ? <>
        <div className="wm-fields" style={{ marginTop: 24 }}>
          <Field label="Full name"><input required minLength={2} maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label="Email address"><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
          <Field label="Contact number"><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={18} /></Field>
          <Field label="Role / specialisation"><input required value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} maxLength={100} /></Field>
          <Field label="Joining date"><input required type="date" max={today()} value={form.joinedOn} onChange={(e) => setForm({ ...form, joinedOn: e.target.value })} /></Field>
          <Field label="Employment status"><select value={form.active ? "active" : "inactive"} onChange={(e) => setForm({ ...form, active: e.target.value === "active" })}><option value="active">Active</option><option value="inactive">Inactive</option></select></Field>
          <div className="wm-span-all"><Field label="Address"><textarea required minLength={5} maxLength={500} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></Field></div>
        </div>
        <hr className="wm-divider" /><h3>Employee documents</h3>
        <p className="wm-help">Photo and ID front/back are required. Qualification documents are optional. Use sample documents only, maximum 2 MB per file.</p>
        <div className="wm-upload-grid">
          {([
            ["photo", "Employee photo", true, true],
            ["idFront", "ID document front", true, false],
            ["idBack", "ID document back", true, false],
            ["qualificationFront", "Qualification document front", false, false],
            ["qualificationBack", "Qualification document back", false, false],
          ] as const).map(([key, label, required, imagesOnly]) => <FileUpload key={key} label={label} required={required} imagesOnly={imagesOnly} value={documents[key]} onChange={(file) => setDocuments((d) => ({ ...d, [key]: file }))} />)}
        </div>
        <label className="wm-check"><input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />I have permission to save these sample employee details and documents in this browser-only demo.</label>
        <div className="wm-actions"><button type="submit" className="wm-btn" disabled={busy}>{busy ? "Saving..." : editing ? "Update Technician" : "Add Technician"}</button>{editing && <button type="button" className="wm-btn wm-btn-secondary" onClick={reset}>Cancel editing</button>}</div>
      </> : <p className="wm-help">First select the store where the employee works. The details and document fields will appear below.</p>}
      <LocalNote files />
    </form>
    {viewed && <Modal title={`Documents / ${viewed.name}`} onClose={() => setViewing("")}>
      <p>{storeName(state, viewed.storeId)} / Joined {displayDate(viewed.joinedOn)}</p>
      <div className="wm-documents">
        <AttachmentView label="Employee photo" file={viewed.photo} />
        <AttachmentView label="ID front" file={viewed.idFront} />
        <AttachmentView label="ID back" file={viewed.idBack} />
        {viewed.qualificationFront && <AttachmentView label="Qualification front" file={viewed.qualificationFront} />}
        {viewed.qualificationBack && <AttachmentView label="Qualification back" file={viewed.qualificationBack} />}
      </div>
      <button className="wm-btn wm-btn-secondary" onClick={() => downloadArchive({ photo: viewed.photo, idFront: viewed.idFront, idBack: viewed.idBack, qualificationFront: viewed.qualificationFront, qualificationBack: viewed.qualificationBack }, viewed.id)}>Download documents (.zip)</button>
    </Modal>}
    {deletion && <Modal title="Delete employee record?" onClose={() => setDeleting("")}>
      <p>Remove <strong>{deletion.name}</strong> from {storeName(state, deletion.storeId)}? This also removes their uploaded files from the demo record. This action cannot be undone.</p>
      <Feedback notice={notice?.tone === "error" ? notice : null} />
      <div className="wm-actions" style={{ marginTop: 24 }}><button className="wm-btn wm-btn-secondary" onClick={() => setDeleting("")}>Cancel</button><button className="wm-btn wm-btn-danger" disabled={busy} onClick={async () => { if (await run(() => dispatch({ type: "delete-technician", id: deletion.id }), "Employee and attached documents removed.")) { if (editing === deletion.id) reset(); setDeleting(""); } }}>Delete employee</button></div>
    </Modal>}
  </div>;
}

export default function Technicians({ lockedStore }: { lockedStore?: string } = {}) {
  const { state, dispatch } = useWorkshop();
  if (!state) return <WorkspaceLoading />;
  return <TechnicianDirectory state={state} dispatch={dispatch} lockedStore={lockedStore} />;
}