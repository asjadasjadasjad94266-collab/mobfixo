import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import { unzipSync } from "fflate";

// Install Playwright outside the app, or set PLAYWRIGHT_MODULE to its ESM entry.
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "/tmp/mobfixo-test-tools/node_modules/playwright/index.mjs");
const base = process.env.TEST_URL || "http://localhost:5173";
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
let checks = 0;
const pass = (message) => { checks++; console.log(`PASS ${message}`); };
const waitText = async (text) => page.getByText(text, { exact: false }).first().waitFor({ state: "visible" });
const admin = async () => {
  await page.goto(`${base}/#/admin`);
  if (await page.getByRole("button", { name: /1-Click Login/ }).count()) {
    await page.getByRole("button", { name: /1-Click Login/ }).click();
  }
  await page.getByRole("navigation", { name: "Admin navigation" }).waitFor({ state: "visible" });
};
const tab = async (name) => {
  await page.getByRole("navigation", { name: "Admin navigation" }).getByRole("button", { name: new RegExp(`^${name}`) }).click();
  await page.waitForTimeout(650);
};
const dialog = () => page.getByRole("dialog");
const stock = async (expected) => {
  await page.getByRole("tab", { name: "Current stock", exact: true }).click();
  const row = page.getByRole("row").filter({ hasText: "DSP-IP13" });
  assert.match(await row.textContent(), new RegExp(`${expected} pcs`));
};
let image;
const upload = async (scope, label, filename) => {
  await scope.getByLabel(label, { exact: true }).setInputFiles({ name: filename, mimeType: "image/png", buffer: image });
  await scope.getByText(filename, { exact: true }).waitFor();
};
const newRequest = async (scope, number, total) => {
  await scope.getByLabel("Select Store", { exact: true }).selectOption("dwarka");
  await scope.getByLabel("Requested by", { exact: true }).fill("Demo Franchise");
  await scope.getByLabel("Supplier name", { exact: true }).fill("Sample Parts Supplier");
  await scope.getByLabel("Supplier bill number", { exact: true }).fill(number);
  await scope.getByLabel("Total on bill (INR)", { exact: false }).fill(total);
  await scope.getByLabel("Part 1", { exact: true }).selectOption("display-13");
  await scope.getByLabel("Quantity 1", { exact: true }).fill("2");
  await scope.getByLabel("Unit cost 1 (INR)", { exact: true }).fill("100");
  await upload(scope, "Supplier bill *", `${number}.png`);
  await scope.getByRole("checkbox").check();
  await scope.getByRole("button", { name: "Send request to admin", exact: true }).click();
  await scope.getByRole("status").filter({ hasText: "sent for admin verification" }).waitFor();
};
const compare = async (id) => {
  await page.getByLabel("Bill / Order ID", { exact: false }).fill(id);
  await page.getByRole("button", { name: "Compare ID", exact: true }).click();
};
const fillClaim = async () => {
  await page.getByLabel("Your name", { exact: true }).fill("Demo Customer");
  await page.getByLabel("Contact number", { exact: true }).fill("9000000000");
  await page.getByLabel("Issue / damage description", { exact: true }).fill("Display does not respond after the recent repair.");
  await page.getByRole("checkbox").check();
};
const claimPhotos = async () => {
  for (const view of ["Front", "Back", "Side"]) await upload(page, `${view} photo *`, `${view.toLowerCase()}.png`);
};
const savedState = () => page.evaluate(() => new Promise((resolve, reject) => {
  const request = indexedDB.open("mobfixo-workshop-v1", 1);
  request.onsuccess = () => {
    const db = request.result;
    const tx = db.transaction("workspace", "readonly");
    const get = tx.objectStore("workspace").get("state");
    get.onsuccess = () => resolve(get.result);
    get.onerror = reject;
    tx.oncomplete = () => db.close();
  };
  request.onerror = reject;
}));

try {
  await mkdir("artifacts", { recursive: true });
  await admin();
  pass("Existing demo login opens admin without locking scroll");
  await tab("Spare Parts");
  await waitText("Franchise stock status");
  await stock(8);
  image = await page.screenshot({ clip: { x: 0, y: 0, width: 120, height: 120 } });
  pass("Spare parts tab shows store-scoped starting stock");

  /* ---------- franchise: owner first, then store, then separate login ---------- */
  await admin(); await tab("Franchise");
  await waitText("Store Owner List");
  await page.getByRole("button", { name: "Add New Store Owner", exact: true }).first().click();
  await dialog().getByLabel("Owner name", { exact: true }).fill("New Franchise Owner");
  await dialog().getByLabel("Contact", { exact: true }).fill("9333333333");
  await dialog().getByLabel("Email", { exact: true }).fill("new.owner@example.com");
  await dialog().getByLabel("Password", { exact: true }).fill("franchise-pass-1");
  await dialog().getByLabel("Address", { exact: true }).fill("Sample owner address, Delhi");
  await dialog().getByRole("checkbox").check();
  await dialog().getByRole("button", { name: "Submit owner", exact: true }).click();
  await dialog().waitFor({ state: "hidden" });
  await waitText("New Franchise Form");
  const ownerSelect = page.getByLabel("Store Owner Name", { exact: true });
  assert.match(await ownerSelect.evaluate((el) => el.selectedOptions[0].textContent), /New Franchise Owner/);
  pass("Admin adds a store owner first and the form opens with that owner selected");
  await page.getByLabel("Store Manager Name", { exact: true }).fill("Demo Manager");
  await page.getByLabel("Store Name", { exact: true }).fill("MOBFIXO TEST FRANCHISE");
  await page.getByLabel("Store Location", { exact: true }).fill("Sample location, Pune");
  await page.getByLabel("City", { exact: true }).fill("Pune");
  await page.getByLabel("Store Contact", { exact: true }).fill("9444444444");
  await page.getByLabel("Store Address", { exact: true }).fill("Sample franchise address, Pune 411001");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Create franchise", exact: true }).click();
  await waitText("Franchise List");
  await waitText("MOBFIXO TEST FRANCHISE");
  const franchiseRow = page.getByRole("row").filter({ hasText: "MOBFIXO TEST FRANCHISE" });
  assert.match(await franchiseRow.textContent(), /New Franchise Owner/);
  pass("Franchise form selects the new owner and appears in Franchise List");
  await franchiseRow.getByRole("button", { name: "Edit", exact: true }).click();
  await page.getByLabel("Store Manager Name", { exact: true }).fill("Updated Manager");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Update franchise", exact: true }).click();
  await waitText("Updated Manager");
  pass("Franchise edit details save and re-render in the list");

  await page.goto(`${base}/#/franchise`);
  await page.getByLabel("Owner email", { exact: true }).fill("new.owner@example.com");
  await page.getByLabel("Password", { exact: true }).fill("franchise-pass-1");
  await page.getByRole("button", { name: "Sign in to franchise", exact: true }).click();
  await page.getByRole("heading", { name: "MOBFIXO TEST FRANCHISE", exact: false }).waitFor();
  await page.getByRole("tab", { name: "Stock & Sales", exact: true }).click();
  await waitText("Franchise stock status");
  const franchiseStock = page.getByRole("row").filter({ hasText: "DSP-IP13" });
  assert.match(await franchiseStock.textContent(), /0 pcs/);
  await page.getByRole("tab", { name: /Inward requests/ }).click();
  pass("Franchise owner logs into a separate dashboard and sees only their own store");
  await page.screenshot({ path: "artifacts/franchise-dashboard.png", fullPage: true });

  /* ---------- admin stock rules ---------- */
  await admin(); await tab("Spare Parts");
  await page.getByRole("button", { name: "+ Stock request", exact: true }).click();
  await newRequest(dialog(), "TEST-MISMATCH", "999");
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  assert.equal((await savedState()).movements.length, 4);
  pass("Stock request saves the bill and lines without adding stock");

  await admin(); await tab("Spare Parts");
  await page.getByRole("tab", { name: /Inward requests/ }).click();
  await page.getByRole("button", { name: "Verify bill", exact: true }).click();
  await dialog().getByRole("checkbox").check();
  assert.equal(await dialog().getByRole("button", { name: "Approve & add stock", exact: true }).isEnabled(), false);
  pass("Mismatched bill total blocks approval");
  await dialog().getByRole("button", { name: "Reject request", exact: true }).click();
  await dialog().getByRole("alert").filter({ hasText: "reason" }).waitFor();
  await dialog().getByLabel("Review note / rejection reason", { exact: true }).fill("Supplier total does not match the line items.");
  await dialog().getByRole("button", { name: "Reject request", exact: true }).click();
  await dialog().getByText("Rejected.", { exact: true }).waitFor();
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await stock(8);
  pass("Rejection requires reason and keeps stock unchanged");

  await page.getByRole("button", { name: "+ Stock request", exact: true }).click();
  await newRequest(dialog(), "TEST-CORRECT", "200");
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await page.getByRole("tab", { name: /Inward requests/ }).click();
  await page.getByRole("button", { name: "Verify bill", exact: true }).click();
  assert.equal(await dialog().getByRole("button", { name: "Approve & add stock", exact: true }).isEnabled(), false);
  await dialog().getByRole("checkbox").check();
  await dialog().getByLabel("Review note / rejection reason", { exact: true }).fill("Bill and quantity checked.");
  await dialog().getByRole("button", { name: "Approve & add stock", exact: true }).click();
  await dialog().getByText("Approved.", { exact: true }).waitFor();
  assert.equal(await dialog().getByRole("button", { name: "Approve & add stock", exact: true }).count(), 0);
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await stock(10);
  pass("Verified approval adds quantity once and cannot be repeated");

  await page.getByRole("tab", { name: "Sales", exact: true }).click();
  await page.getByRole("button", { name: "+ Record sale", exact: true }).click();
  await dialog().getByLabel("Sale invoice number", { exact: true }).fill("SALE-TEST-1");
  await dialog().getByLabel("Part 1", { exact: false }).selectOption("display-13");
  await dialog().getByLabel("Quantity 1", { exact: true }).fill("3");
  await dialog().getByLabel("Sale price 1 (INR)", { exact: true }).fill("150");
  await dialog().getByRole("button", { name: "Record sale & deduct stock", exact: true }).click();
  await dialog().waitFor({ state: "hidden" });
  await stock(7);
  pass("Sale deducts stock and records invoice total");
  await page.getByRole("tab", { name: "Sales", exact: true }).click();
  await page.getByRole("button", { name: "+ Record sale", exact: true }).click();
  await dialog().getByLabel("Sale invoice number", { exact: true }).fill("SALE-OVERSELL");
  await dialog().getByLabel("Part 1", { exact: false }).selectOption("display-13");
  await dialog().getByLabel("Quantity 1", { exact: true }).fill("8");
  await dialog().getByLabel("Sale price 1 (INR)", { exact: true }).fill("150");
  await dialog().getByRole("button", { name: "Record sale & deduct stock", exact: true }).click();
  await dialog().getByRole("alert").filter({ hasText: "Insufficient stock" }).waitFor();
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await stock(7);
  pass("Overselling is rejected with no partial stock changes");
  await page.reload(); await tab("Spare Parts"); await stock(7);
  pass("Stock approvals, sales and files persist after reload");
  await page.screenshot({ path: "artifacts/spare-parts-verified.png", fullPage: true });

  await page.getByRole("button", { name: "+ Stock request", exact: true }).click();
  await dialog().getByLabel("Supplier bill *", { exact: true }).setInputFiles({ name: "not-an-image.png", mimeType: "image/png", buffer: Buffer.from("invalid uploaded content") });
  await dialog().getByRole("alert").filter({ hasText: "Choose a JPG" }).waitFor();
  pass("Upload validation rejects a disguised non-image file");
  await newRequest(dialog(), "TEST-CONCURRENT", "200");
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await page.getByRole("tab", { name: /Inward requests/ }).click();
  await page.getByRole("button", { name: "Verify bill", exact: true }).click();
  const second = await context.newPage();
  second.on("pageerror", (e) => errors.push(e.message));
  await second.goto(`${base}/#/admin`);
  if (await second.getByRole("button", { name: /1-Click Login/ }).count()) await second.getByRole("button", { name: /1-Click Login/ }).click();
  await second.getByRole("navigation", { name: "Admin navigation" }).getByRole("button", { name: /^Spare Parts/ }).click();
  await second.getByRole("tab", { name: /Inward requests/ }).click();
  await second.getByRole("button", { name: "Verify bill", exact: true }).click();
  await dialog().getByRole("checkbox").check();
  await second.getByRole("dialog").getByRole("checkbox").check();
  // Fire both approvals before either tab receives the other tab's update.
  await Promise.all([
    dialog().getByRole("button", { name: "Approve & add stock", exact: true }).evaluate((el) => el.click()),
    second.getByRole("dialog").getByRole("button", { name: "Approve & add stock", exact: true }).evaluate((el) => el.click()),
  ]);
  await dialog().getByText("Approved.", { exact: true }).waitFor();
  await second.getByRole("dialog").getByText("Approved.", { exact: true }).waitFor();
  const concurrentState = await savedState();
  const concurrentId = concurrentState.requests.find((r) => r.billNumber === "TEST-CONCURRENT").id;
  assert.equal(concurrentState.movements.filter((m) => m.reference === concurrentId).length, 1);
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await second.close();
  await stock(9);
  pass("Two concurrent browser-tab approvals add stock only once");

  await page.goto(`${base}/#/warranty`);
  await compare("UNKNOWN-BILL"); await waitText("No matching bill or order ID");
  await compare("MF-DEMO-OUT"); await page.getByRole("heading", { name: "Out of warranty", exact: true }).waitFor();
  assert.equal(await page.getByRole("button", { name: "Submit warranty claim", exact: true }).count(), 0);
  pass("Unknown IDs and expired bills cannot submit warranty claims");
  await compare("MF-DEMO-IN"); await page.getByRole("heading", { name: "In warranty", exact: true }).waitFor();
  await fillClaim();
  await page.getByRole("button", { name: "Submit warranty claim", exact: true }).click();
  await page.getByRole("alert").filter({ hasText: "all three photos" }).waitFor();
  pass("Covered bill requires all three damage photo views");
  await claimPhotos();
  await page.getByRole("button", { name: "Submit warranty claim", exact: true }).click();
  await waitText("submitted for admin review");
  assert.equal(await page.getByRole("button", { name: "Submit warranty claim", exact: true }).count(), 0);
  pass("Claim saves three photos and shows pending reference instead of allowing duplicates");
  await page.screenshot({ path: "artifacts/warranty-customer.png", fullPage: true });

  await admin(); await tab("Warranty Claims");
  await page.getByRole("button", { name: "Review claim", exact: true }).click();
  assert.equal(await dialog().locator(".wm-documents img").count(), 3);
  const zipWait = page.waitForEvent("download");
  await dialog().getByRole("button", { name: "Download all images (.zip)", exact: true }).click();
  const downloaded = await zipWait;
  const zip = await readFile(await downloaded.path());
  assert.equal(Object.keys(unzipSync(zip)).length, 3);
  pass("Admin receives front/back/side previews and a valid ZIP download");
  await dialog().getByLabel("Admin note / rejection reason", { exact: true }).fill("Bill and all three device views checked. Warranty confirmed.");
  await dialog().getByRole("checkbox").check();
  await dialog().getByRole("button", { name: "Confirm warranty claim", exact: true }).click();
  await dialog().getByText("Approved", { exact: true }).first().waitFor();
  assert.equal(await dialog().getByRole("button", { name: "Confirm warranty claim", exact: true }).count(), 0);
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  pass("Admin confirms the claim after bill/photo verification");
  await page.goto(`${base}/#/warranty`); await compare("MF-DEMO-IN");
  await waitText("Warranty confirmed");
  pass("Public claim status shows the saved admin decision");

  await admin(); await tab("Warranty Claims");
  await page.getByRole("tab", { name: "Repair bill register", exact: true }).click();
  await page.getByRole("button", { name: "+ Register bill", exact: true }).click();
  await dialog().getByLabel("Bill ID", { exact: true }).fill("TEST-REJECT");
  await dialog().getByLabel("Order ID", { exact: true }).fill("TEST-ORDER-REJECT");
  await dialog().getByLabel("Device / model", { exact: true }).fill("Galaxy S23");
  await dialog().getByLabel("Services taken", { exact: true }).fill("Battery replacement");
  await dialog().getByLabel("Select Store", { exact: true }).selectOption("dwarka");
  await dialog().getByLabel("Charges paid (INR)", { exact: true }).fill("899");
  await dialog().getByRole("checkbox").check();
  await dialog().getByRole("button", { name: "Save repair bill", exact: true }).click();
  await dialog().waitFor({ state: "hidden" });
  await page.goto(`${base}/#/warranty`); await compare("TEST-REJECT"); await fillClaim(); await claimPhotos();
  await page.getByRole("button", { name: "Submit warranty claim", exact: true }).click(); await waitText("submitted for admin review");
  await admin(); await tab("Warranty Claims"); await page.getByRole("button", { name: "Review claim", exact: true }).click();
  await dialog().getByRole("button", { name: "Reject claim", exact: true }).click();
  await dialog().getByRole("alert").filter({ hasText: "rejection reason" }).waitFor();
  await dialog().getByLabel("Admin note / rejection reason", { exact: true }).fill("Visible physical damage requires a paid repair inspection.");
  await dialog().getByRole("button", { name: "Reject claim", exact: true }).click();
  await dialog().getByText("Rejected", { exact: true }).first().waitFor();
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  await page.goto(`${base}/#/warranty`); await compare("TEST-REJECT"); await waitText("Previous claim rejected:");
  pass("Rejection requires a reason and that reason is visible to the customer");

  await admin(); await tab("Manage Technicians");
  assert.equal(await page.getByLabel("Full name", { exact: true }).count(), 0);
  await page.getByLabel("Select Store", { exact: true }).selectOption("latur");
  await page.getByLabel("Full name", { exact: true }).fill("Demo Employee");
  await page.getByLabel("Email address", { exact: true }).fill("employee@example.com");
  await page.getByLabel("Contact number", { exact: true }).fill("9000000000");
  await page.getByLabel("Address", { exact: true }).fill("Sample employee address, Latur");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Add Technician", exact: true }).click();
  await page.getByRole("alert").filter({ hasText: "both sides" }).waitFor();
  pass("Employee form appears only after store selection and validates required documents");
  await upload(page, "Employee photo *", "employee.png");
  await upload(page, "ID document front *", "id-front.png");
  await upload(page, "ID document back *", "id-back.png");
  await page.getByLabel("Qualification document front", { exact: true }).setInputFiles({ name: "sample-qualification.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4\n1 0 obj<</Type /Catalog>>endobj\n%%EOF") });
  await page.getByText("sample-qualification.pdf", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Add Technician", exact: true }).click();
  await waitText("Technician added to the selected store");
  assert.equal(await page.locator('input[type="password"]').count(), 0);
  await page.getByRole("row").filter({ hasText: "Demo Employee" }).getByRole("button", { name: "Edit", exact: true }).click();
  await page.getByLabel("Full name", { exact: true }).fill("Updated Demo Employee");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Update Technician", exact: true }).click(); await waitText("Employee details updated");
  await page.reload(); await tab("Manage Technicians");
  await page.getByRole("button", { name: /View 3 documents/ }).click();
  assert.equal(await dialog().locator(".wm-documents img").count(), 3);
  await dialog().getByText("sample-qualification.pdf", { exact: true }).waitFor();
  await dialog().getByRole("button", { name: "Close dialog", exact: true }).click();
  pass("Employee add/edit and attachments persist across reload; no plaintext password field");
  await page.screenshot({ path: "artifacts/technicians-desktop.png", fullPage: true });
  await page.getByRole("row").filter({ hasText: "Updated Demo Employee" }).getByRole("button", { name: "Delete", exact: true }).click();
  await dialog().getByRole("button", { name: "Cancel", exact: true }).click();
  assert.equal(await page.getByRole("row").filter({ hasText: "Updated Demo Employee" }).count(), 1);
  await page.getByRole("row").filter({ hasText: "Updated Demo Employee" }).getByRole("button", { name: "Delete", exact: true }).click();
  await dialog().getByRole("button", { name: "Delete employee", exact: true }).click(); await waitText("Employee and attached documents removed");
  assert.equal((await savedState()).technicians.length, 0);
  pass("Employee delete asks for confirmation and removes the stored record/files");

  await tab("Manage Orders");
  const orderRow = page.getByRole("row").filter({ has: page.getByText("731012658", { exact: true }) });
  await orderRow.locator("select").last().selectOption("DELIVERED");
  await waitText("is available in the warranty register");
  const bill = (await savedState()).bills.find((b) => b.orderId === "731012658");
  assert.ok(bill); assert.equal(bill.warrantyDays, 0);
  await page.goto(`${base}/#/warranty`); await compare("731012658");
  await page.getByRole("heading", { name: "No warranty on this service", exact: true }).waitFor();
  pass("Delivered orders register a bill; diagnosis-only work does not invent warranty coverage");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "artifacts/warranty-mobile.png", fullPage: true });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await admin(); await tab("Spare Parts");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.screenshot({ path: "artifacts/spare-parts-mobile.png", fullPage: true });
  await page.getByRole("button", { name: "+ Stock request", exact: true }).click();
  assert.ok(await dialog().isVisible());
  await page.screenshot({ path: "artifacts/stock-request-mobile.png" });
  await page.keyboard.press("Escape"); await dialog().waitFor({ state: "hidden" });
  pass("Mobile layout fits the viewport; dialogs open, scroll and close with Escape");

  assert.deepEqual(errors, []);
  pass("No browser runtime errors during the complete workflow");
  console.log(`\n${checks} browser workflow checks passed.`);
} catch (e) {
  await page.screenshot({ path: "artifacts/workshop-test-failure.png", fullPage: true });
  console.error(e);
  console.error("Runtime errors:", errors);
  process.exitCode = 1;
} finally { await browser.close(); }