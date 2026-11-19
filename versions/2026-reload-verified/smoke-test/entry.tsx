import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import App from "/home/user/sandbox/src/App";

const g: any = globalThis; g.IS_REACT_ACT_ENVIRONMENT = true;
const win: any = g.window; const doc: any = g.document;
const results: any[] = []; const errors: string[] = []; const logs: string[] = [];
const origErr = console.error;
console.error = (...a: any[]) => { logs.push(String(a[0]).split("\n")[0].slice(0, 160)); };
win.addEventListener("error", (e: any) => errors.push("window.error: " + (e.error?.message || e.message)));
process.on("unhandledRejection", (e: any) => errors.push("unhandledRejection: " + (e?.message || e)));
const check = (name: string, ok: any, detail = "") => results.push([name, !!ok, detail]);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const wait = async (ms: number) => { await act(async () => { await sleep(ms); }); };
const text = () => (doc.body.textContent || "") as string;
const click = async (el: any, label = "") => {
  if (!el) { check(`click target exists: ${label}`, false); return; }
  await act(async () => { el.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true })); });
};
const setInput = async (el: any, value: string) => {
  const proto = el.tagName === "TEXTAREA" ? win.HTMLTextAreaElement.prototype : win.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")!.set!;
  await act(async () => { setter.call(el, value); el.dispatchEvent(new win.Event("input", { bubbles: true })); });
};
const setSelect = async (el: any, value: string) => {
  const setter = Object.getOwnPropertyDescriptor(win.HTMLSelectElement.prototype, "value")!.set!;
  await act(async () => { setter.call(el, value); el.dispatchEvent(new win.Event("change", { bubbles: true })); });
};
const all = (sel: string, rootEl: any = doc) => Array.from(rootEl.querySelectorAll(sel)) as any[];
const byText = (sel: string, t: string, rootEl: any = doc) => all(sel, rootEl).find((e) => (e.textContent || "").trim().includes(t));
const main = () => doc.querySelector("main");
const selects = () => all("select", main());
const shown = (s: any) => (s.options[s.selectedIndex]?.textContent || "").trim();
const navBtn = (label: string) => all("aside nav button").find((b) => (b.querySelector("span.flex-1")?.textContent || "").trim() === label);
const goTab = async (label: string) => { await click(navBtn(label), `sidebar ${label}`); await wait(1100); };

const exactBtn = (t: string) => all("button", main()).find((b) => b.textContent.trim() === t);
const searchFor = async (q: string) => { await setInput(main().querySelector('input[placeholder="Search here"]'), q); await click(exactBtn("Search"), "Search"); await wait(200); };
const renameFirstRow = async (to: string) => { const row = all("tbody tr", main())[0]; await click(byText("button", "Edit", row), "Edit row"); await setInput(main().querySelector("tbody input"), to); await click(byText("button", "Save", main()), "Save"); await wait(200); };
const priceState = () => { const x = selects(); return { brand: shown(x[0]), phone: shown(x[1]), service: shown(x[2]), input: main().querySelector("form input")?.value }; };

let root: any;
const mount = async (hash: string) => {
  if (root) await act(async () => root.unmount());
  win.sessionStorage.clear(); win.location.hash = hash;
  doc.body.innerHTML = '<div id="root"></div>';
  root = createRoot(doc.getElementById("root"), {
    onUncaughtError: (e: any) => errors.push("UNCAUGHT render error: " + (e?.message || e)),
    onCaughtError: (e: any) => errors.push("CAUGHT render error: " + (e?.message || e)),
  });
  await act(async () => { root.render(createElement(App)); });
};

(async () => {
  /* ---------- 1. login ---------- */
  await mount("#/admin"); await wait(300);
  check("login page renders at #/admin", text().includes("Sign in to the lab"));
  await click(byText("button", "1-Click Login"), "1-Click Login"); await wait(1900);
  check("dashboard opens after login", text().includes("Workshop control") && text().includes("Repair enquiries"));

  /* ---------- 2. every sidebar tab ---------- */
  const tabs: [string, string][] = [
    ["Bookings", "Manage the repair queue"], ["Services", "Published repair catalogue"],
    ["Customers", "Everyone who has booked"], ["Manage Brands", "Use this option to manage brands!"],
    ["Manage Phones", "Use this option to manage phones!"], ["Manage Services", "Use this option to manage services!"],
    ["Services Price", "Manage phone services price!"], ["Bulk Price Update", "Do not upload single device price"],
    ["Manage Orders", "Delete this Order!"],
  ];
  for (const [label, marker] of tabs) { await goTab(label); check(`tab opens: ${label}`, text().includes(marker)); }

  /* ---------- 3. Services Price: seeded example must be reachable ---------- */
  await goTab("Services Price");
  let s = selects();
  check("price: brand dropdown shows VIVO", shown(s[0]) === "VIVO", `shows "${shown(s[0])}"`);
  check("price: phone dropdown shows V15 pro", shown(s[1]) === "V15 pro", `shows "${shown(s[1])}"`);
  check("price: service dropdown shows Touch And Lcd", shown(s[2]) === "Touch And Lcd", `shows "${shown(s[2])}"`);
  let priceInput = main().querySelector("form input");
  check("price: auto-fetched 4200.00", priceInput?.value === "4200.00", `input="${priceInput?.value}"`);
  check("price: table lists Touch And Lcd row", !!byText("tbody tr", "Touch And Lcd", main()));
  await setInput(priceInput, "4300"); await click(byText("button", "Update Price", main()), "Update Price"); await wait(250);
  check("price: confirmation shown after Update Price", text().includes("Updated Touch And Lcd"));
  check("price: table shows new 4300.00", !!byText("tbody tr", "4300.00", main()));

  /* ---------- 4. renaming a brand must keep its phones ---------- */
  await goTab("Manage Brands");
  const vivoRow = all("tbody tr", main()).find((r) => r.children[1]?.textContent.trim() === "Vivo");
  await click(byText("button", "Edit", vivoRow), "Edit Vivo");
  await setInput(main().querySelector("tbody input"), "Vivo Mobiles");
  await click(byText("button", "Save", main()), "Save brand"); await wait(150);
  check("brand: rename applied", !!all("tbody tr", main()).find((r) => r.children[1]?.textContent.trim() === "Vivo Mobiles"));
  await goTab("Manage Phones");
  await setSelect(selects()[0], "Vivo Mobiles"); await wait(300);
  check("brand: renamed brand still has its phones", text().includes("V 25 PRO"), text().includes("No phones added") ? "phones list is empty" : "");

  await goTab("Services Price");
  let st = priceState();
  check("rename brand: price + selection follow (VIVO MOBILES / 4300.00)", st.brand === "VIVO MOBILES" && st.input === "4300.00", JSON.stringify(st));
  await goTab("Manage Phones"); await searchFor("V15 pro"); await renameFirstRow("V15 Pro Max");
  await goTab("Services Price"); st = priceState();
  check("rename phone: price + selection follow (V15 Pro Max / 4300.00)", st.phone === "V15 Pro Max" && st.input === "4300.00", JSON.stringify(st));
  await goTab("Manage Services"); await searchFor("Touch And Lcd"); await renameFirstRow("Touch + LCD");
  await goTab("Services Price"); st = priceState();
  check("rename service: price + selection follow (Touch + LCD / 4300.00)", st.service === "Touch + LCD" && st.input === "4300.00", JSON.stringify(st));

  /* ---------- 5. bulk: download sheet -> fill -> choose file -> pick type -> Upload ---------- */
  await goTab("Bulk Price Update");
  let lastBlob: any = null;
  g.URL.createObjectURL = (b: any) => { lastBlob = b; return "blob:test"; }; g.URL.revokeObjectURL = () => {};
  s = selects();
  await setSelect(s[0], "Apple"); await wait(100); s = selects();
  await setSelect(s[1], "iPhone 13"); await wait(100);
  await click(byText("button", "Download CSV", main()), "Download CSV"); await wait(100);
  const csv: string = lastBlob ? await lastBlob.text() : "";
  const rows = csv.split("\n");
  check("bulk: template has header + one blank row per service", rows.length > 20 && rows[0].includes("Service Name") && rows.slice(1).every((r) => r.startsWith('"Apple","iPhone 13",') && r.endsWith(',""')), `${rows.length} lines`);
  const filled = csv.replace('"Apple","iPhone 13","Battery",""', '"Apple","iPhone 13","Battery","5100"');
  const fileInput = doc.getElementById("bulk-file");
  let chosen: any[] = []; // emulate real browsers: setting value = "" empties the selected file list
  Object.defineProperty(fileInput, "files", { configurable: true, get: () => chosen });
  Object.defineProperty(fileInput, "value", { configurable: true, get: () => (chosen.length ? "C:\\fakepath\\x.csv" : ""), set: (v: string) => { if (v === "") chosen = []; } });
  const choose = async (content: string, name: string) => { chosen = [new win.File([content], name, { type: "text/csv" })]; await act(async () => { fileInput.dispatchEvent(new win.Event("change", { bubbles: true })); }); await wait(200); };
  const pressUpload = async () => { await click(exactBtn("Upload"), "Upload"); await wait(500); return (all("p", main()).find((p) => /uploaded|Choose a CSV|upload type|No prices found/i.test(p.textContent))?.textContent || "").trim(); };
  await choose(csv, "blank-template.csv");
  check("bulk: chosen file name shown, nothing uploaded yet", text().includes("blank-template.csv") && !/uploaded ·/.test(text()));
  await setSelect(selects()[2], "single"); await wait(100);
  let banner = await pressUpload();
  check("bulk: unfilled sheet is rejected, not reported as success", /No prices found/.test(banner), `banner: "${banner.slice(0, 70)}"`);
  await choose(filled, "bulk-prices-Apple-iPhone 13.csv");
  banner = await pressUpload();
  check("bulk: Upload button uploads the chosen file", /uploaded/.test(banner), `banner: "${banner.slice(0, 70)}"`);
  await goTab("Services Price");
  s = selects(); await setSelect(s[0], "Apple"); await wait(100);
  s = selects(); await setSelect(s[1], "iPhone 13"); await wait(100);
  s = selects(); await setSelect(s[2], "Battery"); await wait(200);
  priceInput = main().querySelector("form input");
  check("bulk: uploaded price is live (Apple / iPhone 13 / Battery = 5100.00)", priceInput?.value === "5100.00", `input="${priceInput?.value}"`);

  /* ---------- 5c. delete the currently selected brand ---------- */
  s = selects(); await setSelect(s[0], "Vivo Mobiles"); await wait(150);
  await goTab("Manage Brands");
  const delRow = all("tbody tr", main()).find((r) => r.children[1]?.textContent.trim() === "Vivo Mobiles");
  await click(byText("button", "Delete", delRow), "Delete brand"); await wait(200);
  await goTab("Services Price");
  const ps = priceState();
  check("delete brand: Services Price falls back to a real brand and its own phone", ps.brand === "APPLE" && ps.phone === "iPhone 12" && text().includes("Service Price for iPhone 12"), JSON.stringify(ps));
  await goTab("Manage Phones");
  check("delete brand: Manage Phones resets to 'Select a brand!'", text().includes("Select a brand above to view"));

  /* ---------- 6. orders ---------- */
  await goTab("Manage Orders");
  check("orders: full store name shown", text().includes("Store: ASR FIXIT IMPHAL 23"));
  await setSelect(selects()[0], "MOBFIXO DWARKA");
  await click(byText("button", "Update Store", main()), "Update Store"); await wait(200);
  check("orders: changing store keeps the 'placed through web' badge", text().includes("Store: MOBFIXO DWARKA") && text().includes("Order placed"));
  await setInput(main().querySelector("textarea"), "250");
  await click(byText("button", "Update Cost", main()), "Update Cost"); await wait(200);
  check("orders: inventory cost saved and locked", text().includes("₹250.00") && !main().querySelector("textarea"));
  await setSelect(selects().find((x) => all("option", x).some((o) => o.value === "DELIVERED")), "DELIVERED"); await wait(200);
  check("orders: status change applies", /Current Status:\s*DELIVERED/.test(text()));

  /* ---------- 7. sign out, public pages ---------- */
  await click(byText("aside button", "Sign out"), "Sign out"); await wait(300);
  check("sign out returns to login", text().includes("Sign in to the lab"));
  await mount("#/"); await wait(3200);
  check("home page renders", text().includes("MORE THAN") && text().includes("From the workshop"));
  await mount("#/about"); await wait(2600);
  check("about page renders", text().includes("One line."));

  console.log("\n==== RESULTS ====");
  for (const [n, ok, d] of results) console.log(`${ok ? "PASS" : "FAIL"}  ${n}${d ? "   -> " + d : ""}`);
  const fails = results.filter((r) => !r[1]).length;
  console.log(`\n${results.length - fails}/${results.length} passed`);
  console.log("runtime errors:", errors.length ? "\n  " + [...new Set(errors)].join("\n  ") : "none");
  const uniq = [...new Set(logs)];
  console.log("console.error lines:", uniq.length ? "\n  " + uniq.slice(0, 12).join("\n  ") : "none");
  process.exit(fails || errors.length ? 1 : 0);
})().catch((e) => { origErr("HARNESS CRASH:", e); process.exit(2); });
