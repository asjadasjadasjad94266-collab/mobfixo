# Component Version History

Yahan purane versions ke snapshots rakhe jaate hain, taaki zaroorat pade to
wapas copy karke restore kiya ja sake.

> **Important:** Ye folder build me nahi jaata. Ye sirf reference hai.

## Snapshot format

```
versions/
  2026-XX-XX-<label>/
    ComponentName.tsx
    NOTES.md        <- kya badla, kyun badla
```

## Notes for the assistant

Jab bhi kisi component me **bada** change ho (theme rewrite, layout change,
naya animation system), to purane version ko yahan save karo:

1. `versions/<date>-<label>/` folder banao
2. Purani file ka content wahan copy karo
3. Ek chhota `NOTES.md` likho — kya badla, kyun

Naye user ke "pehle wala chahiye" kehne par yahan se **copy-paste** karke
restore karo. Conversation se reconstruct karne se fast aur accurate hai.

## Restoring

```bash
cp versions/2026-01-01-dark-hero/Hero.tsx src/components/Hero.tsx
```

Phir build:
```bash
npm run build
```
