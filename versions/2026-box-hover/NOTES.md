# VOLTA + ASR FixIt content + hover effect library

**Prompt tha:** "content asrfixit.com se lo, animations effects ADD karna hai
REPLACE nahi karna — box par cursor aaye to wo halte huye (slow-smooth) dikhe"

## Kya add hua

### 1. NEW: RepairServices.tsx (ASR content)
6 service cards from asrfixit.com:
- All Brand Repair / Phone Repair / Tablet Repair / Laptop Repair /
  Data Recovery / Doorstep Service
- Dotted background pattern (asrfixit jaisa)
- Position: Manifesto ke baad

### 2. NEW hover effects (10 effect library in index.css)
`.shine`      — button pe light sweep (skewed highlight left→right)
`.lift`       — card 9px upar uthta hai, slow 0.9s
`.edge-glow`  — andar se orange ring glow
`.drift-img`  — image 1.09x zoom, 1.3s slow
`.ul-grow`    — orange underline left se grow
`.ring-draw`  — badge ke bahar soft orange ring
`.nudge`      — icon right ko 5px slide
`.spin-hover` — icon 360° rotate (1.1s)
`.wipe-fill`  — background bottom se fill
`.slideup-text` — text upar slide, neeche se orange duplicate

### 3. RepairServices cards pe effects
- **3D tilt** — card cursor ko follow karta hai (rotateX/Y ±7-9°)
- **cursor-following glow** — radial gradient cursor ke peeche
- image 1.14x slow zoom (1.4s)
- **orange multiply tint** fade-in 0.9s (asrfixit ka red wash)
- icon box -6° tilted → hover pe 0° + upar slide + cocoa color
- title cocoa → ember
- "Learn more" underline draw + arrow circle fill

### 4. Existing sections me classes add ki
- Hero primary button → `.shine`
- Hero secondary button → `.ring-draw`
- StickyOrderBar button → `.shine`
- Features cards → `.lift .edge-glow`, icons → `.ring-draw .spin-hover`
- Palette cards → `.shine`, Copy label → `.ul-grow`

**Kuch bhi remove nahi hua** — saare purane animations intact hain.

## Restore
```bash
cp versions/2026-asr-content-effects/*.tsx src/components/
cp versions/2026-asr-content-effects/App.tsx src/
cp versions/2026-asr-content-effects/index.css src/
cp versions/2026-asr-content-effects/data.ts versions/2026-asr-content-effects/motion.ts src/lib/
cp versions/2026-asr-content-effects/index.html .
npm run build
```
Assets: src/assets/exploded.jpg + phone-stand.jpg (AI generated)

---

## UPDATE — 3D tilt hataya, simple box hover

**Prompt:** "ye awala section circle me ragra isse boxes wale me karo"

`TiltCard` (3D cursor-follow tilt) hata diya — wo "circle me ragra" lag raha tha.

Ab `BoxCard` hai:
- card **seedha** hai, koi rotate nahi
- hover pe **2.5px upar lift** (0.9s slow)
- **soft orange glow** card ke peeche (bg-ember/12)
- border ember + shadow deep
- baaki sab effects wahi (image zoom, orange tint, icon slide, underline)

Cleaner aur predictable — mobile pe bhi consistent.
