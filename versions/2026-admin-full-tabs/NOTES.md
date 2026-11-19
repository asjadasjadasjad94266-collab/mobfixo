# Admin — all B options inside A

**Prompt:** "option A ke bhi andar ye sare option do jo B option ke andar hai
jitne options B me hai utne options A me bhi do"

## Sidebar tabs (all working)
1. **Overview** — 4 stat cards, Repair activity line chart, Service mix bars
2. **Bookings** — full queue (B screenshot se exact)
3. **Services** — 6-service catalogue
4. **Customers** — customer directory

## Bookings (matches B screenshot)
- Heading "Bookings" + "Manage the repair queue and export a CSV."
- **NEW BOOKING** (orange, clipboard icon) → modal form
- **EXPORT CSV** (white, download icon) → real CSV download
- Filters: **All (n) · New · In progress · Ready · Complete** — counts + active black
- Table columns: JOB · CUSTOMER · REPAIR · QUOTE · STATUS · CHANGE STATUS
- Rows: id + datetime, customer + phone, repair, ₹quote, colored status chip,
  **status dropdown (live update)**
- Empty-state row when filter has no matches
- Sidebar Bookings badge = live "New" count

## New Booking modal
Customer name · phone · repair type (auto-fills quote from Services price) ·
quote · initial status → adds to top of queue

## Services
- 6 cards: Screen / Battery / Chip-Level / Water Damage / Software & Data /
  Charging Port
- Price, turnaround, warranty, jobs completed, usage bar

## Customers
- Table: name (initials block), phone + email, jobs, lifetime spend, last visit

## CSV export
Generates `mobfixo-bookings.csv` via Blob + auto-download.

## All corners `rounded-none` (100% boxes). Build pass.
