# Admin login fix

## Bug (aapne report kiya: "option A login nahi hora")

`src/App.tsx` ka scroll-lock effect har route pe chalta tha — including
`#/admin`. Woh effect `document.documentElement.style.overflow = "hidden"`
set kar deta tha, aur admin routes preloader skip karte hain to `ready` hamesha
`false` rehta tha. Matlab:

- `ready === false` → `lock(true)` → html + body dono `overflow:hidden`
- Admin route pe koi preloader nahi tha jo `ready = true` kare
- Isliye poora login page **scroll aur input dono band** tha
- Login ke baad dashboard bhi lock me rehta tha

## Fix

```jsx
const isAdmin = route === "/admin" || route === "/dashboard";

useEffect(() => {
  const lock = (on) => { ... };

  if (isAdmin) {
    lock(false);              // admin routes kabhi lock nahi
    return () => lock(false);
  }
  lock(!ready);
  return () => lock(false);
}, [ready, isAdmin]);

if (isAdmin) return authed ? <AdminDashboard/> : <AdminLogin/>;
```

Aur `#/admin` / `#/dashboard` ke liye ek hi `isAdmin` flag use hota hai.

## Entry points (verified)
- Nav → "Admin" (href="/admin" → hash `#/admin`)
- Footer → "Staff" (href="#/admin")
- Mobile menu → "Admin Console ↗" (href="#/admin")
- URL: `#/admin` ya `#/dashboard`

## Login credentials
- email:    admin@mobfixo.in
- password: mobfixo2026
- ya "1-Click Login →" button

## Session
`sessionStorage["volta-admin"] === "1"` se persist. Sign out se clear.
Agar login na chale to sessionStorage clear karke dekho.
