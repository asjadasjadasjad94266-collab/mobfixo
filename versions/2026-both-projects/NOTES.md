# BOTH suggested projects — side by side

**Prompt tha:** "now show both a and b suggested project"

## Kya hai
Ek single site jisme dono projects tab-switch karke dikh rahe hain:

### Project A — VOLTA · Precision Mobile
- Dark espresso hero with exploded render + floating finish cards
- Velocity marquee
- Espresso manifesto (orange highlights)
- "Three finishes you can hold." — wide tilted cards + COPY hex
- Sticky stacking cards ("Four promises, in writing.")
- Full-size gallery (5 sticky plates)
- VOL | TA doors
- Giant VOLTA footer wordmark

### Project B — MobFixo / ASR FixIT
- Dark nav with phone icon, Register/Login
- Dotted background hero + phone mockup, "repair, refurbished & resale"
- 3 service cards with **red wash on hover** + sliding icon boxes
- How it works — 3 steps
- Reviews with 5 stars
- Gradient CTA + footer

## Switch
`src/Demo.tsx` me `useState<Key>` — top sticky bar me do buttons.
`AnimatePresence mode="wait"` se smooth cross-fade.

## Files
```
src/Demo.tsx              ← switcher (tabs)
src/demo/VoltaProject.tsx  ← Project A (self-contained)
src/demo/MobFixoProject.tsx ← Project B (self-contained)
src/main.tsx               ← renders <Demo />
```

## Original projects alag se chahiye to
- A only → `versions/2026-9th-volta-full/`
- B only → `versions/2026-features-fixed/` (MobFixo)

## Restore THIS
```bash
cp versions/2026-both-projects/Demo.tsx versions/2026-both-projects/main.tsx versions/2026-both-projects/index.html .
cp versions/2026-both-projects/index.css src/
cp -r versions/2026-both-projects/demo src/
cp versions/2026-both-projects/data.ts src/lib/
# components folder bhi chahiye (Primitives etc)
cp versions/2026-9th-volta-full/*.tsx src/components/
npm run build
```
