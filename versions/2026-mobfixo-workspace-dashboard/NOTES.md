# MobFixo Admin Workspace — exact screenshot replica in Project A

**Prompt tha:** "admin dashboard aisa karo as it is" + "re load karo projects"

## Dashboard (src/pages/AdminDashboard.tsx) — 100% screenshot match

### Layout
- **Left sidebar** (w-60, #111 black, sticky h-screen):
  - Logo: **MobFixo** (Mob white, Fixo orange #f2540a)
  - "ADMIN WORKSPACE" letterspaced gray
  - Nav: Overview (active = orange bg), Bookings (badge "1"),
    Services, Customers — icons, hover
  - Bottom: "View public site" + "Sign out"

### Main area (bg #f4f3f1)
- Eyebrow: "WORKSHOP CONTROL" (orange, tracking wide)
- H1: "Overview" (Fraunces serif)
- Top-right: ● Demo data pill · bell with orange dot · black "MF" avatar
- **Demo banner**: peach bg #fdf1ea, border #f6d9c6, ⚠ orange icon,
  "**Demo dashboard.** Sample records and edits are stored only in this
  browser. Connect a real authentication/API backend before using customer
  data in production."

### 4 stat cards (rounded-2xl, decorative corner ring, icon box top-right)
1. **Orange bg** — REPAIR ENQUIRIES / **8** / All recorded requests / clipboard
2. **Black bg** — IN THE WORKSHOP / **02** / New + in progress / wrench
3. **White card** — COMPLETED VALUE / **₹6,595** / From completed sample jobs / chart
4. **Orange bg** — WARRANTY COVER / **90 days** / 5 completed demo repairs / shield

### Bottom row
- **Repair activity** (col-span-2): serif title + "Sample bookings · last 12
  weeks" + "12 WEEKS" pill; SVG line chart — orange polyline, 12 dots,
  gradient area fill, dashed grid
- **Service mix**: title + "Bookings by repair type" + orange chart icon;
  bars — Screen 2 (orange, full), Battery 2 (black, full), Water Damage 1
  (black, half)

### Tabs
- Overview = above
- Bookings = one sample row (BK-1042, badge 1)
- Services / Customers = simple demo panels

## Login rebranded to MobFixo
- `admin@mobfixo.in` / `mobfixo2026`
- Logo MobFixo, "Admin workspace", "← Back to public site"
- 1-Click Login button intact

## Projects reloaded / verified
- **Project A** = current `src/` → VOLTA site, 17 sections, builds to
  dist/index.html (1.2 MB single file)
- **Project B** = `versions/2026-both-projects/demo/MobFixoProject.tsx`
  (ASR FixIT / MobFixo) — snapshot intact
- Dashboard routes: `#/admin`, `#/dashboard`

## Restore
```bash
cp versions/2026-mobfixo-workspace-dashboard/*.tsx src/pages/
cp versions/2026-mobfixo-workspace-dashboard/App.tsx versions/2026-mobfixo-workspace-dashboard/Router.tsx src/
npm run build
```
