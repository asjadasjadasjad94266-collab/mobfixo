# Workshop Modules

The existing cream, espresso and burnt-orange styling is preserved. All added controls use straight corners. The entry point remains `src/App.tsx`.

## Access

- `#/admin`: demo admin login. Sidebar entries include **Franchise**, **Spare Parts**, **Warranty Claims**, **Manage Technicians**.
- `#/franchise`: separate franchise **owner login and dashboard**, linked from the website menu/footer and admin Franchise tab.
- `#/warranty`: customer warranty comparison and claim form, linked from Warranty Claims and the website menu/footer.

## Franchise

1. Admin opens **Franchise > Store Owner List** and uses **Add New Store Owner**. This creates an owner name, email, contact, address and password before any store exists.
2. After the owner is added, the New Franchise Form opens with that owner selected. Fill store details, manager, city, contact, discount, optional GST, address and image, then **Create franchise**.
3. Store Owner List supports edit/delete. An owner linked to a franchise cannot be deleted until that franchise is removed/assigned. Franchise List supports search, edit and Disable/Enable. Pending stock requests must be resolved before disabling a store.
4. The owner signs in at `#/franchise` with their own email/password. Their separate dashboard shows Overview, Stock & Sales, Technicians, Warranty and Store profile, only for their store. Multiple active stores assigned to one owner create a store switcher.
5. Admin-added owner passwords are PBKDF2-SHA256 hashed with a random salt. The seeded demo owner is explicitly marked and uses `owner@mobfixo.in / owner2026`. No password is displayed in the owner list.
6. Stock approval and warranty decisions stay admin-only. A disabled franchise cannot create stock requests, sales or technician records.

## Spare Parts

1. Add a part to the catalogue if required. Its starting stock is zero.
2. Select a store and submit a request with supplier, bill number/date, line items, bill total and a bill attachment.
3. Admin opens **Inward requests > Verify bill**, inspects the attachment and compares quantities and costs.
4. Approval requires an explicit verification checkbox and an exactly matching bill total. It adds stock once. Rejection requires a reason and changes no stock.
5. **Sales > Record sale** subtracts available stock. Non-integer quantities, duplicate invoices and insufficient stock are rejected without partial changes.
6. The stock ledger records all opening balances, approved inward quantities and sales per store.

Inventory is derived from the ledger, not an independently editable stock number. Validation and mutations run inside one IndexedDB read/write transaction so two browser tabs cannot approve the same request twice or oversell a shared balance.

## Warranty

1. Compare a bill ID or order ID. The form looks up the saved repair bill and uses its service date and warranty length; customers cannot supply their own service date.
2. Coverage runs through the displayed expiry date, inclusive. Unknown IDs, future dates, cancelled bills, expired bills and zero-day warranties cannot be submitted.
3. Covered claims require contact details, remarks and **front, back and side** photos.
4. Admin reviews the bill, images and coverage on the claim's submission date, then approves or rejects with a note. An in-date bill alone does not automatically approve physical damage.
5. All photos can be previewed, individually downloaded or downloaded together as a ZIP. Comparing the bill again on the public form shows the saved decision.

Sample IDs: `MF-DEMO-IN` (covered), `MF-DEMO-OUT` (expired), `MF-DEMO-NONE` (no coverage). Their dates are seeded relative to the first visit and do not reset on refresh.

Marking an order **DELIVERED** creates bill `MF-<order ID>` once. Repeated status updates never restart the warranty. Regular sample repairs receive 90 days; diagnosis-only work receives no warranty. A paid sample bill can also be registered manually in **Warranty Claims > Repair bill register**. This is not PDF OCR or external invoice verification.

## Technicians

Select a store first, then add name, email, contact, address, specialisation, joining date and employment status. Upload a photo and ID front/back; qualification front/back documents are optional. Search/filter, edit, preview, ZIP download and confirmed deletion are available. Editing keeps existing files unless replaced or removed.

This is an employee directory/form, not another dashboard or a login-account system. No employee passwords are collected or displayed.

## Storage and Limits

New workflow records, repair orders and attachments persist in the `mobfixo-workshop-v1` IndexedDB database. Changes are shared between tabs of the same browser/origin using BroadcastChannel. Clearing site data removes them. Different devices do not share this data.

Files are restricted by actual file signature to JPG, PNG, WebP or PDF, up to 2 MB each. Claim photos and employee photos accept images only. The forms show save/upload errors rather than claiming success when storage fails.

This remains a browser-local demo with the existing demo admin login. It does not provide real user authentication, franchise isolation, server-side permissions, private file storage, email delivery or cross-device synchronization. Use sample files only. Connect a secure backend before using real customer bills, photos or employee identity documents. Older brands/phones/pricing tools retain their existing temporary state.

## Verification

- Type check: `npx tsc --noEmit -p tsconfig.json`
- Domain tests: bundle `tests/workshop-domain.test.ts` with esbuild for Node, then run it with `node --test`.
- Browser tests: `tests/workshop-browser.mjs` uses Playwright against `TEST_URL` (default `http://localhost:5173`). `PLAYWRIGHT_MODULE` can point to a Playwright ESM entry installed outside the app.
- Production build: `npm run build`

The source snapshot before this change is `versions/2026-before-workshop-modules/`, with the original folder structure and assets preserved.

Verified against the production bundle: 21 domain-rule tests and 28 Chromium workflow checks passed. Franchise checks cover owner-first creation, owner auto-selection, store edit, owner login, separate store-scoped dashboard, and stock isolation. This includes two concurrent approvals from separate tabs, stock persistence, invalid-file rejection, expired warranties, claim image ZIPs, employee documents after refresh, delivered-order bill creation, and a 390px mobile viewport. No browser runtime errors were observed in those tests.