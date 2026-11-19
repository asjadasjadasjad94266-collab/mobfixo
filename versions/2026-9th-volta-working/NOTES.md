# 9th prompt — VOLTA · Precision Mobile (working)

**Prompt tha:** "gallery section circle form me hoagaya i want in full size"

**Ye COMPLETE snapshot hai — App.tsx + main.tsx included.**
(2026-9th-volta-full me main.tsx nahi tha, isliye restore ke baad build fail hota tha)

## Brand
- **Name:** VOLTA — Precision Mobile
- **Tagline:** "More than just a phone."
- **Location:** 12 Keizersgracht 481, 1015 CJ Amsterdam, NL
- **Founder:** Ilya Volta, chief engineer · Est. 2014 Rotterdam

## Palette
cocoa #4B342E · cocoa-deep #33231F · cocoa-ink #241816
espresso #362620 · espresso-ink #221914 · espresso-line #4A362D
muted-dark #A08D81 · cream #F8FAE7 · cream-dim #EEE8D2
ember #C05600 · ember-soft #E2792B · ember-deep #8F3F00

## Sections (16)
1. Preloader — V·O·L·T·A
2. Nav — VOLTA / Precision Mobile
3. Hero — exploded render, "MORE THAN JUST A PHONE.", floating finish cards
4. Marquee — tilted 2nd row
5. Manifesto — espresso
6. Features — "Built slowly, on purpose."
7. StackCards — "The Volta Standard / Four promises, in writing."
8. Collection — pinned horizontal, "Every Volta"
9. Interlude — rotating badge
10. Process — "From Sand to Signal"
11. Gallery — FULL SIZE (62/74/86vh, side-by-side captions)
12. Palette — "Three finishes you can hold." + COPY hex
13. Voices — 5 stars, ghost quote, italic
14. Doors — VOL | TA
15. Footer — "HOLD THE FUTURE.", giant VOLTA
16. StickyOrderBar — "Volta One · Flagship $899"

## Scroll-viewport thresholds lowered (animations reliably fire)
amount: 0.5→0.1, 0.4→0.08, 0.35→0.05, 0.3→0.05, 0.2→0.05, gallery 0.01

## Assets needed (src/assets/)
- exploded.jpg     (Hero)  — AI generated
- phone-stand.jpg  (Interlude) — AI generated

## RESTORE — copy this exactly
```bash
rm -f src/demo/*.tsx src/Demo.tsx
rmdir src/demo 2>/dev/null
rm -f src/components/RepairServices.tsx src/assets/hero-box.jpg
cp versions/2026-9th-volta-working/*.tsx src/components/
cp versions/2026-9th-volta-working/App.tsx src/
cp versions/2026-9th-volta-working/index.css src/
cp versions/2026-9th-volta-working/data.ts versions/2026-9th-volta-working/motion.ts src/lib/
cp versions/2026-9th-volta-working/index.html .
```

### ⚠️ main.tsx bhi theek karna zaroori hai
main.tsx ko `./App` render karna chahiye, `./Demo` nahi:
```tsx
import App from "./App";
createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
```
