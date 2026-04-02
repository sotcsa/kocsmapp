# AGENTS.md — Kocsmatérkép Budapest

## Projekt összefoglaló

Statikus, egyoldalas webalkalmazás, amely budapesti kocsmákat, romkocsmákat, sörözőket és borozókat jelenít meg interaktív térképen. Nincs backend, nincs build rendszer — tiszta HTML + CSS + vanilla JS.

## Architektúra

```
index.html  ─→  HTML struktúra (fejléc, oldalsáv, térkép container, modálok)
style.css   ─→  Minden stílus (design tokenek, sötét/világos téma, reszponzív)
pubs.js     ─→  Adatréteg (PUBS globális tömb, 35 objektum)
app.js      ─→  Teljes alkalmazáslogika
```

### Betöltési sorrend
1. `pubs.js` — globális `PUBS` tömb létrehozása
2. `app.js` — téma kezelés → térkép inicializálás → markerek → szűrők → események

### Külső függőségek (CDN)
- **MapLibre GL JS** (`unpkg.com/maplibre-gl@latest`) — térkép renderelés
- **OpenFreeMap** csempék — `tiles.openfreemap.org/styles/bright` és `/dark`
- **Google Fonts** — DM Sans betűtípus

## Fájlok részletesen

### `pubs.js`
- Egyetlen globális változó: `const PUBS = [...]`
- Minden elem: `{ name, type, address, rating, desc, lat, lng }`
- Típusok: `"romkocsma"`, `"söröző"`, `"borozó"`, `"kocsma"`
- Értékelés: 1.0–5.0 (float)
- Koordináták: WGS84 (lat/lng)

### `app.js`
Moduláris IIFE-k és globális függvények:

| Szekció | Leírás |
|---------|--------|
| **THEME** | IIFE — `data-theme` attribútum kezelése `<html>`-en, ikon váltás, térkép stílus frissítés |
| **MAP INIT** | `maplibregl.Map` létrehozás, `window._map` globális referencia |
| **MARKERS** | `createMarkerEl()`, `openPopup()`, `addMarkers()` — egyedi DOM markerek és popup-ok |
| **SIDEBAR LIST** | `renderList()`, `highlightCard()` — kártyák generálása, aktív állapot kezelés |
| **FILTERING** | `getFilteredPubs()`, `applyFilters()` — értékelés, típus, szöveges szűrő |
| **GEOLOCATION** | `navigator.geolocation` → felhasználói marker + távolság kijelzés (`haversine()`) |
| **DISTANCE MEASURE** | Két pont közötti távolságmérés térképkattintással, vonalrajzolás GeoJSON source-szal |
| **SHARE** | Modális ablak az aktuális URL másolásához |

Fontos globális változók:
- `window._map` — MapLibre térkép példány
- `markers` — aktív marker objektumok tömbje
- `activePopup` / `activeCard` — aktuálisan kijelölt popup/kártya
- `currentMinRating`, `currentType`, `currentSearch` — szűrő állapotok
- `userLat`, `userLng` — felhasználó pozíciója (ha elérhető)

### `style.css`
- CSS custom properties (design tokenek) a `:root`-ban
- `[data-theme="dark"]` felülírások
- `@media (prefers-color-scheme: dark)` rendszertéma fallback
- Reszponzív breakpoint: `768px` — mobil nézetben az oldalsáv alulra kerül (45vh)
- Egyedi marker stílus: elforgatott lekerekített négyzet (`rotate(-45deg)`)

### `index.html`
- Magyar nyelv (`lang="hu"`)
- Szemantikus struktúra: `<header>`, `<aside>` (sidebar), `<div id="map">`
- Inline SVG ikonok (nincs ikon-könyvtár függőség)
- A végén van egy `data-pplx-inline-edit` script blokk (Perplexity szerkesztő) — **ne módosítsd, de nem szükséges az alkalmazás működéséhez**

## Gyakori fejlesztési feladatok

### Új kocsma hozzáadása
Adj hozzá egy objektumot a `PUBS` tömb végére a `pubs.js`-ben:
```js
{ name: "...", type: "kocsma", address: "...", rating: 4.2, desc: "...", lat: 47.xxxx, lng: 19.xxxx }
```
Más fájlt nem kell módosítani.

### Új típus hozzáadása
1. `pubs.js` — használd az új típusnevet a `type` mezőben
2. `app.js` — add hozzá a `typeEmoji` és `typeColor` objektumokhoz
3. `style.css` — adj hozzá `.pub-type-badge[data-type="ujtipus"]` stílusokat (light + dark)
4. `index.html` — adj hozzá egy `<button class="filter-btn type-btn" data-type="ujtipus">` gombot a `.type-filter` div-be

### Térkép testreszabása
- Középpont/zoom: `app.js` → `new maplibregl.Map({ center, zoom })`
- Stílus: `app.js` → OpenFreeMap URL-ek a téma kezelőben

### Stílusváltoztatás
- Design tokenek: `style.css` `:root` blokk
- Sötét téma: `[data-theme="dark"]` blokk

## Kódolási konvenciók
- Vanilla JS, nincs framework/bundler
- Globális scope, IIFE-k az izoláláshoz
- Magyar nyelvű UI szövegek és kommentek
- CSS-ben BEM-szerű osztálynevek (de nem szigorú BEM)
- Ékezetes típusnevek (`söröző`, `borozó`) — figyelj erre szűrésnél és adatkezelésnél
