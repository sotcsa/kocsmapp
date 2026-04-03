# Kocsmapp v2.0 - Release Notes

Örömmel mutatjuk be a Kocsmapp legújabb, funkciókban gazdag frissítését!  Az ezelőtti letisztult térképből egy interaktív pub guide lett, amely segít az estéid hatékony megtervezésében, anélkül, hogy bonyolult technológiai hálózatra vagy szerverre lenne szükség.

## 🎉 Új Funkciók és Képességek (Features)

*   **❤️ Kedvencek Rendszere (Favorites):**
    *   Lehetőség van a kedvenc kocsmáid lementésére (helyi memória/localStorage segítségével).
    *   Az oldalsávon egy egykattintásos gyorsszűrővel ("Kedvencek") azonnal listázhatod csak ezeket a helyeket.
*   **🟢 Dinamikus Nyitvatartás (Working Hours):**
    *   Mostantól minden kocsma valós/becsült nyitvatartási idővel rendelkezik.
    *   Valós időben számolunk: zöld badge jelzi, ha a hely éppen nyitva van, piros pedig ha zárva. Külön szűrőgomb ("Most nyitva") is készült erre.
*   **💰 Árszínvonal Indikátor (Price Tiers):**
    *   Minden pub kapott egy ($-től $$$$-ig terjedő) árszínvonal mutatót.
    *   Külön szűrőtáblát építettünk az oldalsávra az árszint szerinti villámgyors szelektáláshoz.
*   **🚶 Útvonaltervezés Integráció (Routing):**
    *   A "Helyzetem beállítása" után a felugró ablakokon megjelent a **"📍 Útvonal"** gomb.
    *   A gombra kattintva a nyílt forrású OSRM (Open Source Routing Machine) azonnal megtervez egy utca szintű (gyalogos) útvonalat a kocsmáig.
*   **🍻 Kocsmatúra-tervező Panel (Pub Crawl):**
    *   Megjelent az új "Túrához" gomb, amivel különböző állomásokat gyűjthetsz össze.
    *   Egy új, felugró navigációs panel az alsó sarokban (hasonló a távolságmérőhöz) kilistázza a beválasztott állomásokat.
    *   A térképen sötétkék drótvonal (szaggatott GeoJSON) jelöli az összeálló estéd útvonalát!
*   **🗺️ Városrészi Fókuszálás (District Zoom):**
    *   Az apró ujjmozdulatok spórolásáért a kereső alatt megjelent egy legördülő Select menü, amivel gombnyomásra rárepülhetünk (FlyTo) Pest vagy Buda kiválasztott negyedére.
*   **📸 Képgaléria alapú UI:**
    *   Lecseréltük az unalmas száraz kártyákat: a listában kisképek, a térképes popupokban hatalmas, esztétikus borítóképek dominálnak.

## 🛠️ Architektúra és Stílusmódosítások (Changes)

*   **Design finomhangolások (`style.css`):**
    *   A MapLibre információs buborékokat (popup-okat) tágabbra vettük a képek és navigációs hálózat támogatásához, megtartva a meglévő Glassmorphism / sötét mód támogatását.
*   **Bővített API struktúra (`pubs.js`):**
    *   A JS adatszerkezet (35 meglévő kocsma) masszívan kibővült az `image`, a `price`, és az `hours` entitásokkal.
*   **Teljesítmény & Optimalizáció:**
    *   A plusz számítások (pl. OSRM API hívások async, localStorage kezelés) optimalizálva lettek Vanilla JS-ben. Működéséhez **továbbra is 0 függőség, backend nélküli (BaaS) statikus HTML kell csak.**

---
*Frissítve a `49dd058f`-es feladatcsomag részeként.*
