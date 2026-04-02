# 🍻 Kocsmatérkép Budapest

Interaktív térképes webalkalmazás, amely Budapest legjobb kocsmáit, romkocsmáit, sörözőit és borozóit jeleníti meg egy modern, MapLibre GL alapú térképen.

## ✨ Funkciók

- **Interaktív térkép** — MapLibre GL JS + OpenFreeMap csempékkel, navigációs vezérlővel
- **35 budapesti hely** — romkocsmák, sörözők, borozók és klasszikus kocsmák kézzel válogatott listája
- **Szűrés és keresés**
  - Értékelés szerinti szűrés (Mind / 4+ / 4.5+)
  - Típus szerinti szűrés (romkocsma, söröző, borozó, kocsma)
  - Szabad szöveges keresés név vagy cím alapján
- **Oldalsáv** — görgethetős kártyalista a helyekről, értékeléssel és címmel
- **Popup részletek** — kattintásra leírás, értékelés, cím + közvetlen Google Maps link
- **Geolokáció** — saját pozíció megjelenítése, távolság kijelzés a helyektől
- **Távolságmérő** — két pont közötti légvonalbeli távolság mérése Haversine-formulával
- **Sötét/világos téma** — automatikus rendszertéma-követés, kézi váltás gombbal (a térkép stílusa is változik)
- **Megosztás** — az aktuális URL kimásolása modális ablakból
- **Reszponzív dizájn** — mobil nézetben az oldalsáv alulra csúszik, a térkép felül marad

## 📁 Projektstruktúra

```
kocsmapp/
├── index.html      # Fő HTML oldal (fejléc, oldalsáv, térkép, modálok)
├── app.js          # Alkalmazáslogika (térkép, markerek, szűrés, mérés, téma)
├── pubs.js         # Kocsma-adatbázis (PUBS tömb, 35 elem)
├── style.css       # Teljes stíluslap (design tokenek, sötét/világos téma, reszponzív)
├── README.md       # Ez a fájl
└── AGENTS.md       # Fejlesztői kontextus AI ágensek számára
```

## 🛠️ Technológia

| Komponens      | Technológia                                                    |
| -------------- | -------------------------------------------------------------- |
| Térkép         | [MapLibre GL JS](https://maplibre.org/) (CDN)                  |
| Csempék        | [OpenFreeMap](https://openfreemap.org/) (bright / dark stílus) |
| Betűtípus      | [DM Sans](https://fonts.google.com/specimen/DM+Sans) (Google Fonts) |
| Build rendszer | Nincs — statikus HTML/CSS/JS, azonnal futtatható               |

## 🚀 Indítás

Nincs build lépés. Bármilyen HTTP szerverrel kiszolgálható:

```bash
# Python
python3 -m http.server 8000

# Node.js (npx)
npx serve .

# Vagy egyszerűen nyisd meg az index.html-t böngészőben
open index.html
```

## 🗃️ Adatformátum

A `pubs.js` fájlban a `PUBS` tömb tartalmazza az összes helyet. Egy elem szerkezete:

```js
{
  name: "Szimpla Kert",           // Hely neve
  type: "romkocsma",              // Típus: "romkocsma" | "söröző" | "borozó" | "kocsma"
  address: "1075 Budapest, ...",  // Teljes cím
  rating: 4.5,                    // Értékelés (1.0–5.0)
  desc: "Leírás...",              // Rövid bemutató szöveg
  lat: 47.4964,                   // Szélesség (WGS84)
  lng: 19.0618                    // Hosszúság (WGS84)
}
```

Új hely hozzáadásához egyszerűen adj hozzá egy új objektumot a `PUBS` tömbhöz.

## 🎨 Testreszabás

- **Színek & design tokenek** — `style.css` tetején a `:root` és `[data-theme="dark"]` blokkok
- **Típus színek & emojik** — `app.js` `typeEmoji` és `typeColor` objektumok
- **Térkép középpont** — `app.js` `center: [19.0560, 47.4950]` és `zoom: 13`

## 📄 Licensz

Szabadon felhasználható.
