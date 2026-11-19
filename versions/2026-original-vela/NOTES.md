# VELA · Crafted Chocolate — ORIGINAL first-prompt project

Ye wahi project hai jo **pehle prompt** pe banaya gaya tha, ab restore kiya gaya.

## Brand
- **Name:** VELA — Crafted Chocolate
- **Tagline:** "More than just a treat."
- **Location:** 1841 Folsom Street, San Francisco · Est. 1998
- **Founder:** Elena Vela, head chocolatier

## Palette (original reference se)
- Chocolate Brown `#4B342E`
- Cream `#F8FAE7`
- Burnt Orange `#C05600`

## Sections (order)
1. Preloader — V·E·L·A letter mask reveal, % counter, two-tone curtain
2. Nav — circular clip-path mobile menu
3. Hero — parallax truffle box photo, "MORE THAN JUST A TREAT.", floating palette cards
4. Marquee — velocity-reactive, 2 rows (second one tilted, outlined text)
5. Manifesto — word-by-word scroll ink reveal
6. Features ("Why Vela") — 3 cards + atelier parallax image
7. Collection — pinned horizontal scroll gallery, 5 truffle boxes
8. Interlude — parallax + rotating circular SVG badge
9. Process ("From Bean to Bliss") — sticky cross-fade, 4 steps
10. Palette — 3 tall swatch cards, tap-to-copy hex
11. Voices — swipeable testimonials + animated counters
12. Footer — newsletter CTA + ribbon marquee + giant parallax VELA wordmark
13. StickyOrderBar

## Hero image
`src/assets/hero-box.jpg` — AI generated, build me inline hoti hai
(viteSingleFile ki wajah se)

## Restore
```bash
cp versions/2026-original-vela-full/*.tsx src/components/
cp versions/2026-original-vela/index.css src/
cp versions/2026-original-vela/data.ts src/lib/
cp versions/2026-original-vela/index.html .
npm run build
```

**Note:** `hero-box.jpg` `src/assets/` me regenerate karna padega agar delete
ho jaye — `generate_image` tool se same prompt use karo (NOTES.md ke paas
prompt is file me nahi hai, main conversation me hai).

---

## UPDATE — complete snapshot available

`versions/2026-original-vela-full/` me **App.tsx bhi included** hai.
Us folder se restore karo, warna App.tsx missing rahega aur build fail hoga:

```bash
cp versions/2026-original-vela-full/*.tsx src/components/
cp versions/2026-original-vela-full/App.tsx src/
cp versions/2026-original-vela-full/index.css src/
cp versions/2026-original-vela-full/data.ts versions/2026-original-vela-full/motion.ts src/lib/
cp versions/2026-original-vela-full/index.html .
npm run build
```
