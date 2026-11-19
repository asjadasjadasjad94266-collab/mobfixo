import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useWorkshop } from "@/lib/workshop/storage";
import { readAttachment, downloadAttachment } from "@/lib/workshop/files";
import { type Attachment, type Decision, type WorkshopAction, type WorkshopState } from "@/lib/workshop/domain";
import "./workshop.css";

export type Dispatch = (action: WorkshopAction) => Promise<WorkshopState>;
export type WorkspaceProps = { state: WorkshopState; dispatch: Dispatch };
export type Notice = { tone: "success" | "error" | "info"; text: string } | null;

export function useOperation() {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const running = useRef(false);
  const run = async <T,>(task: () => Promise<T>, message?: string): Promise<T | undefined> => {
    if (running.current) return;
    running.current = true; setBusy(true); setNotice(null);
    try {
      const result = await task();
      if (message) setNotice({ tone: "success", text: message });
      return result;
    } catch (e) {
      setNotice({ tone: "error", text: e instanceof Error ? e.message : "Unable to save. Please try again." });
      return undefined;
    } finally { running.current = false; setBusy(false); }
  };
  return { busy, notice, setNotice, run };
}

export function WorkspaceLoading() {
  const { error, reload } = useWorkshop();
  return <div className="workshop-module wm-empty" role={error ? "alert" : "status"}>
    {error || "Loading saved workshop data..."}
    {error && <button className="wm-btn wm-btn-secondary" onClick={() => void reload()}>Retry</button>}
  </div>;
}

export function Feedback({ notice }: { notice: Notice }) {
  if (!notice) return null;
  return <div className={`wm-banner wm-banner-${notice.tone}`} role={notice.tone === "error" ? "alert" : "status"}>{notice.text}</div>;
}

export function SectionHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="wm-heading"><div><h2>{title}</h2><p>{description}</p></div>{action && <div className="wm-actions">{action}</div>}</div>;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  const id = useId();
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ id?: string; "aria-describedby"?: string }>, { id, "aria-describedby": hint ? `${id}-hint` : undefined })
    : children;
  return <div className="wm-field"><label htmlFor={id}>{label}</label>{control}{hint && <small id={`${id}-hint`}>{hint}</small>}</div>;
}

export function StoreSelect({ value, onChange, label = "Select Store", required = true, disabled = false }: {
  value: string; onChange: (id: string) => void; label?: string; required?: boolean; disabled?: boolean;
}) {
  const { state } = useWorkshop();
  const stores = state?.franchises ?? [];
  return <Field label={label}><select required={required} value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled || !stores.length}>
    <option value="">{stores.length ? "Select store" : "No franchises yet"}</option>
    {stores.map((s) => <option key={s.id} value={s.id} disabled={s.status !== "Active" && s.id !== value}>{s.name}{s.status === "Disabled" ? " (disabled)" : ""}</option>)}
  </select></Field>;
}

export function StatusBadge({ status }: { status: Decision | string }) {
  return <span className={`wm-status wm-status-${status.toLowerCase().replace(/\s/g, "-")}`}><span aria-hidden="true" />{status}</span>;
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="wm-empty">{children}</div>;
}

export function LocalNote({ files = false }: { files?: boolean }) {
  return <p className="wm-local-note">Browser-local demo. Records{files ? " and uploaded files" : ""} are saved on this device, not sent to a server. Use sample data only.</p>;
}

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => { if (dialog?.open) dialog.close(); };
  }, []);
  return createPortal(<dialog ref={ref} className="workshop-module wm-dialog" aria-labelledby={titleId}
    onCancel={(e) => { e.preventDefault(); onClose(); }}
    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="wm-dialog-inner">
      <header><h2 id={titleId}>{title}</h2><button type="button" className="wm-close" onClick={onClose} aria-label="Close dialog">&times;</button></header>
      {children}
    </div>
  </dialog>, document.body);
}

export function AttachmentView({ file, label }: { file: Attachment; label: string }) {
  const [preview, setPreview] = useState(false);
  const image = file.type.startsWith("image/");
  return <div className="wm-attachment">
    {image ? <button type="button" className="wm-preview" onClick={() => setPreview(true)} aria-label={`Preview ${label}`}>
      <img src={file.dataUrl} alt={label} />
    </button> : <span className="wm-pdf">PDF</span>}
    <div><strong>{label}</strong><span className="wm-filename" title={file.name}>{file.name}</span>
      <button type="button" className="wm-text-btn" onClick={() => downloadAttachment(file)}>Download</button>
    </div>
    {preview && <Modal title={label} onClose={() => setPreview(false)}><img className="wm-preview-large" src={file.dataUrl} alt={label} /></Modal>}
  </div>;
}

export function FileUpload({ label, value, onChange, imagesOnly = false, required = false }: {
  label: string; value?: Attachment; onChange: (value: Attachment | undefined) => void; imagesOnly?: boolean; required?: boolean;
}) {
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  return <div className="wm-upload">
    <Field label={`${label}${required ? " *" : ""}`} hint={`${imagesOnly ? "JPG, PNG or WebP" : "JPG, PNG, WebP or PDF"} / up to 2 MB`}>
      <input ref={inputRef} type="file" disabled={reading} aria-required={required} accept={imagesOnly ? "image/jpeg,image/png,image/webp" : "image/jpeg,image/png,image/webp,application/pdf"}
        onChange={async (e) => {
          const f = e.currentTarget.files?.[0];
          if (!f) return;
          setReading(true); setError("");
          try { onChange(await readAttachment(f, imagesOnly)); }
          catch (err) { setError(err instanceof Error ? err.message : "Unable to read file."); }
          finally { setReading(false); if (inputRef.current) inputRef.current.value = ""; }
        }} />
    </Field>
    {reading && <p className="wm-help" role="status">Reading file...</p>}
    {error && <p className="wm-error" role="alert">{error}</p>}
    {value && <><AttachmentView file={value} label={label} /><button type="button" className="wm-text-btn" onClick={() => onChange(undefined)}>Remove file</button></>}
  </div>;
}