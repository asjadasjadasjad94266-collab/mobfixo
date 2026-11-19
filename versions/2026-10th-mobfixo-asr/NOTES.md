# 10th prompt — MobFixo · ASR Fix It content

**Prompt tha:** "ab ek kaam karo ye sab formte rahene do our sara content
https://www.asrfixit.com/ is website se lo our agar kuch isme animation thme
achcha lage to usse bhi add karo Our comnapny name MobFixo karo"

## Brand
- **Name:** MobFixo
- **Tagline:** "We will fix it, till we make it"
- **Location:** Ramphal Chowk, Sector 7, Dwarka, New Delhi 110075
- **Phone:** +91 98110 24871
- **Hours:** Mon – Sun · 10:00 – 21:00

## Palette (espresso-brown era — 10th prompt ke time ka)
- cocoa `#4B342E`, cocoa-deep `#33231F`, cocoa-ink `#241816`
- espresso `#362620`, espresso-ink `#221914`, espresso-line `#4A362D`
- muted-dark `#A08D81`
- cream `#F8FAE7`, cream-dim `#EEE8D2`
- ember `#C05600`, ember-soft `#E2792B`, ember-deep `#8F3F00`

## Content (ASR Fix It se)
- 6 **Services** with prices: Screen ₹1,499 / Battery ₹899 / Water ₹999 /
  Chip-Level ₹1,999 / Software ₹499 / Tablet ₹1,299
- 6 **Why choose us**: 90-Day Warranty, Genuine Parts, Data Stays Private,
  Same-Day Service, Skilled Technicians, Free Diagnosis
- 4 **Reviews**: Priya R., Neha T., Aman S., Rajesh P. (5 stars each)
- 6 **FAQ** accordion items
- Stats: 28+ states, 25k+ customers, 32k+ repairs, 99% satisfaction
- Skill bars: Diagnostics 96%, Screen & Body 99%, Chip-Level 88%
- 10 brand names marquee

## Sections (order)
1. Preloader — M·O·B·F·I·X·O
2. Nav — circular menu, phone number in menu
3. Hero — exploded render parallax, "YOUR PHONE, FIXED WHILE YOU WAIT.",
   floating grade cards
4. Marquee — promises + 10 brands
5. Manifesto — scroll ink, "we will fix it till we make it" orange
6. Features — 6 cards + "32,000+ devices repaired" lab image strip
7. **Services** — 6 cards w/ per-column parallax + blur entrance,
   booking form (device/issue/phone), skill bars, mini counters
8. StackCards ("How it works") — sticky stacking, 4 cards
9. Interlude — parallax phone-stand + rotating badge "MobFixo · Dwarka Delhi"
10. Process — sticky cross-fade, Diagnose → Approve → Repair → Test & Warranty
11. **Gallery** ("Our workshop") — 5 full-bleed sticky stacking plates
12. Palette ("Pick your part grade") — tilted wide cards, copy quote code
13. Voices — espresso, 5 orange stars, ghost quote mark, swipe + auto-advance,
    stats bands
14. Doors — MOB | FIXO split reveal
15. Footer — **FAQ accordion** + CTA + ribbon marquee + parallax wordmark
16. StickyOrderBar — "Screens from ₹1,499 → Book"

## Restore
```bash
cp versions/2026-10th-mobfixo-asr/*.tsx src/components/
cp versions/2026-10th-mobfixo-asr/index.css src/
cp versions/2026-10th-mobfixo-asr/data.ts src/lib/
cp versions/2026-10th-mobfixo-asr/index.html .
npm run build
```

**Note:** `src/assets/exploded.jpg` + `phone-stand.jpg` regenerate karne padenge
agar delete ho jaye. Ye Hero aur Interlude me use hoti hain.
