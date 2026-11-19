# Option A me "From the Workshop" video section (Option B se liya)

**Prompt tha:** "option B ka suggestion achchha lagra isse option A me dalo
wo hata ke"

## Kya hua
A ka purana VideoSection (single big poster player + "Inside the MobFixo
repair lab") **hata diya** — uski jagah B wala 3-card workshop design aa gaya,
A ke espresso/ember theme me:

### Design (B se exact)
- Eyebrow: orange dash + "FROM THE WORKSHOP"
- Heading: **Real work.** (white serif) / **No magic tricks.** (italic ember)
- Right me paragraph: "See the care behind each repair..."
- **3 video cards** (16:10 thumbnails):
  - WORKSHOP TOUR → "Inside a phone repair"
  - SCREEN REPLACEMENT → "Screen repair, step by step"
  - CHIP-LEVEL WORK → "Board-level repair in action"
  - Card footer: serif title + orange ↗ arrow
  - Hover: card lift + border ember + image zoom 1.12x + title color change
- Play button: pulsing ember ring + solid circle
- Duration badge: 2:31 / 4:12 / 6:05
- Footnote: "Repair footage courtesy of ASR Fixit. Workshop details are
  independent." (MobFixo naam hata diya kyunki A = VOLTA)

### Lightbox
- Card click → fixed overlay with blurred poster, 5-bar equalizer animation,
  title, "Coming soon · duration" pill, ← Back button, close ✕

### Theme
- Section bg = `bg-espresso-ink` (#221914) — A ka token
- Text = cream, accent = ember (#C05600)
- id="film" — sticky bar isi ke upar hide hota hai

## Files
- src/components/VideoSection.tsx (poora rewrite)

## Restore
```bash
cp versions/2026-workshop-video-in-A/VideoSection.tsx src/components/
npm run build
```
