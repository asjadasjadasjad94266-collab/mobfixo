# Reload + verification pass

Snapshot keeps the real folder layout (`src/…`, `index.html`), so restoring is:

    rm -rf src && cp -r versions/2026-reload-verified/src src
    cp versions/2026-reload-verified/index.html .
    npm run build

(Older snapshots are flat; copying them with `*.tsx` into `src/components/` is what left a
stale duplicate `src/components/App.tsx` behind. That file and the unused `hero-box.jpg` were removed.)

## What was verified
- `npx tsc --noEmit` — clean. `vite build` does NOT type-check, so a green build proves little.
- `smoke-test/` — mounts the real app in jsdom, signs in, opens all 10 admin tabs and exercises
  price update, renames, deletes, bulk CSV upload and orders. 37/37 checks pass, no runtime errors.
  Needs `jsdom` installed outside the project (see run.sh; paths point at /tmp).

## Defects found by the test and fixed (all in src/pages/AdminDashboard.tsx)
1. Login "not working" — real cause: the Services Price change used `useEffect` without importing
   it, so the dashboard threw the moment it rendered after sign-in. (Import fixed in the previous
   turn; the scroll-lock explanation given then was not the root cause.)
2. Services Price seed data: default selection was "V15 pro / Touch And Lcd" but neither existed in
   the phone / service lists, so the dropdowns showed "S1 / Audio Jack" over another item's price.
   Added the missing phone + services; selections are now always resolved against real items.
3. "Updated …" confirmation after Update Price was wiped immediately by the auto-fetch effect.
4. Renaming a brand / phone / service orphaned its phones and prices — renames now carry them.
5. Deleting the selected brand left stale selections on other tabs.
6. Bulk upload: the Upload button never had a file (the picker was reset on choose). The chosen
   file is now kept and sent on Upload; an unfilled sheet is rejected instead of shown as success.
7. Orders: store name was cut to its first word; "placed through web" badge depended on the store
   name; "NFAR" typo -> "NEAR".

## Known limits (unchanged)
- Admin data lives in React state only: it resets on page refresh. No backend.
- Login is a hard-coded demo credential in the client, not real authentication.
- Bulk "upload type" (single / all) must be chosen but is not checked against the file contents.
- Device receiving form / Invoice buttons only show a message; they do not generate documents.
