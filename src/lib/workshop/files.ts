import { zipSync } from "fflate";
import { uid, type Attachment } from "./domain";

export async function readAttachment(file: File, imagesOnly = false): Promise<Attachment> {
  if (!file.size || file.size > 2 * 1024 * 1024) throw new Error("Choose a non-empty file of 2 MB or less.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  let type = "";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) type = "image/jpeg";
  else if (bytes[0] === 0x89 && String.fromCharCode(...bytes.slice(1, 4)) === "PNG") type = "image/png";
  else if (String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") type = "image/webp";
  else if (String.fromCharCode(...bytes.slice(0, 5)) === "%PDF-") type = "application/pdf";
  if (!type || (imagesOnly && type === "application/pdf")) throw new Error(imagesOnly ? "Choose a JPG, PNG or WebP photo." : "Choose a JPG, PNG, WebP or PDF document.");
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("The file could not be read. Please select it again."));
    reader.readAsDataURL(new Blob([bytes], { type }));
  });
  return { id: uid("FILE"), name: file.name, type, size: file.size, dataUrl };
}

export function downloadAttachment(file: Attachment) {
  const link = document.createElement("a");
  link.href = file.dataUrl;
  link.download = file.name;
  document.body.append(link); link.click(); link.remove();
}

export function downloadArchive(files: Record<string, Attachment | undefined>, name: string) {
  const entries: Record<string, Uint8Array> = {};
  for (const [label, file] of Object.entries(files)) {
    if (!file) continue;
    const raw = atob(file.dataUrl.split(",")[1]);
    entries[`${label}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`] = Uint8Array.from(raw, (c) => c.charCodeAt(0));
  }
  const zip = zipSync(entries, { level: 0 });
  const url = URL.createObjectURL(new Blob([new Uint8Array(zip).buffer], { type: "application/zip" }));
  const link = document.createElement("a");
  link.href = url; link.download = `${name}.zip`;
  document.body.append(link); link.click(); link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}