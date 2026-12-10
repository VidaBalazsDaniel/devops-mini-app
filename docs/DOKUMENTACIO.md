# DevOps Taskboard - részletes dokumentáció

## 1. Projekt áttekintése

A projekt egy egyszerű, böngészőben működő feladatkezelő alkalmazás. A feladat
üzleti funkciója a feladatok létrehozása, állapotának módosítása, szűrése és
törlése. A projekt fő hangsúlya a forráskód automatizált buildelésén, tesztelésén
és telepítésén van.

A megoldás GitHub repositoryban található:

- Repository: https://github.com/VidaBalazsDaniel/devops-mini-app
- Éles alkalmazás: https://vidabalazsdaniel.github.io/devops-mini-app/
- CI/CD rendszer: GitHub Actions
- Telepítési környezet: GitHub Pages

## 2. Üzleti funkcionalitás

Az alkalmazás a következő műveleteket támogatja:

1. Új feladat létrehozása.
2. A feladat nevének megadása és automatikus szóközök nélküli kezdő/záró
   karakterekre történő normalizálása.
3. Feladat nyitott vagy kész állapotúként történő jelölése.
4. Feladatok szűrése **Mind**, **Nyitott** és **Kész** szerint.
5. Feladat törlése.
6. Az adatok böngésző-specifikus helyi tárolásban történő megőrzése.

Az adatokat a böngésző `localStorage` mechanizmusa tárolja. A feladatok ezért
localhost szerver leállítása, böngésző bezárása és újratöltés esetén is
megmaradnak. Másik böngészőben vagy eszközön az adatok nem automatikusan
szinkronizálódnak, mert nincs központi adatbázis és felhasználói azonosítás.

## 3. Technológiai felépítés

A projekt külső futtatókörnyezet-függőséget nem használ. A forrás kizárólag
natív HTML-, CSS-, JavaScript- és Node.js-eszközöket alkalmaz.

| Elem | Fájl vagy könyvtár | Feladat |
| --- | --- | --- |
| Felhasználói felület | `src/index.html` | Oldalszerkezet és űrlap |
| Megjelenés | `src/styles.css` | Reszponzív kialakítás |
| UI-logika | `src/app.js` | Eseménykezelés, szűrés és helyi tárolás |
| Üzleti logika | `src/task-store.js` | Feladatok létrehozása, listázása, módosítása és törlése |
| Tesztek | `test/task-store.test.js` | Üzleti logika automatizált ellenőrzése |
| Build | `scripts/build.js` | A telepítési artifact létrehozása |
| Helyi szerver | `scripts/serve.js` | A buildelt alkalmazás helyi kiszolgálása |
| Pipeline | `.github/workflows/ci-cd.yml` | Build, teszt és deployment |
| Függőségi lockfile | `package-lock.json` | Reprodukálható npm környezet |

## 4. A forráskód működése

### 4.1. Üzleti logika

A `createTaskStore` függvény a feladatok állapotát egy tömbben tartja. Az
`add` művelet üres nevet tiltanak, majd egy UUID-val azonosított feladatot
hoz létre. A `toggle` művelet megfordítja a kész állapotot, a `remove` pedig
eltávolítja a kiválasztott elemet. A `list` függvény az összes, csak a nyitott
vagy csak a kész feladatot adja vissza.

### 4.2. Felhasználói felület

Az `src/app.js` betöltéskor visszaolvassa a böngésző `localStorage`-ából a
korábban mentett feladatokat. Az űrlap elküldésekor új feladat kerül a
store-ba, majd a UI újrarajzolódik. A szűrőgombok a jelenlegi szűrési
állapotot változtatják meg. A változások minden művelet után mentésre kerülnek.

### 4.3. Build folyamat

A `npm run build` törli a korábbi `dist` könyvtárat, létrehozza újra, majd
belemásolja az alkalmazás négy telepítendő fájlját:

- `index.html`
- `app.js`
- `task-store.js`
- `styles.css`

A build ellenőrzi, hogy a bemeneti fájlok léteznek, valamint hogy az
`index.html` a megfelelő JavaScript- és CSS-erőforrásokra hivatkozik.

## 5. Tesztelés

A tesztek Node.js beépített tesztfuttatójával futnak, külső tesztkeretrendszer
nékül. A következő eseteket ellenőrzik:

- feladat hozzáadása és a név szóközeinek normalizálása;
- üres feladat elutasítása;
- állapotváltás és szűrés;
- feladat törlése.

Helyi futtatás:

```powershell
npm test
```

A tesztfuttatás eredménye 4 sikeres teszt.

## 6. Helyi futtatás és ellenőrzés

1. Telepítsd a Node.js 22-es vagy újabb verzióját.
2. A projekt könyvtárában futtasd:

   ```powershell
   npm ci
   npm test
   npm run build
   npm start
   ```

3. Nyisd meg a `http://localhost:8080` címet.
4. Adj hozzá egy feladatot, változtasd meg az állapotát, szűrj, majd töröld.
5. Frissítsd az oldalt, és ellenőrizd, hogy a feladatok megmaradtak-e.

A `PORT` környezeti változóval más port is megadható:

```powershell
$env:PORT = "9090"
npm start
```

## 7. Verziókezelés

A projekt Git verziókezelést használ. A fő ág neve `main`. A forrás és a
konfiguráció a következő repositoryba került:

```text
https://github.com/VidaBalazsDaniel/devops-mini-app.git
```

Az alkalmazás módosítása után a következő lépésekkel kerülhet új verzió a
repositoryba:

```powershell
git add .
git commit -m "Leiras a valtoztatasrol"
git push origin main
```

## 8. CI/CD pipeline

A `.github/workflows/ci-cd.yml` workflow a következő eseményekre indul:

- push a `main` ágra;
- pull request;
- kézi indítás a GitHub Actions felületén.

### 8.1. Build és teszt job

A `test-and-build` job:

1. lekéri a repository tartalmát;
2. Node.js 22-es környezetet állít be;
3. a lockfile alapján telepíti a függőségeket;
4. lefuttatja a teszteket;
5. elkészíti a `dist` artifactot;
6. feltölt egy GitHub Pages artifactot.

### 8.2. Deployment job

A `deploy` job csak a `main` ág push vagy kézi indítás eseményénél fut. A build
job sikeres befejezése után a `actions/deploy-pages@v4` művelet a GitHub Pages
környezetbe telepít.

Az alábbi repository-jogosultságok szükségesek:

- `contents: read`;
- `pages: write`;
- `id-token: write`.

### 8.3. GitHub Pages beállítása

A repository **Settings → Pages → Build and deployment** menüpontján a forrás
értéke **GitHub Actions**. A workflow sikeres futása után az alkalmazás URL-je
a GitHub Pages környezetben jelenik meg.

## 9. Telepítés és eredmény

A pipeline utolsó sikeres futásának eredménye:

- build és tesztek sikeresek;
- a `dist` artifact létrejött;
- a GitHub Pages deployment sikeres;
- az alkalmazás HTTP 200 válasszal érhető el;
- az oldal tartalma tartalmazza a **DevOps Taskboard** nevet.

Éles cím:

https://vidabalazsdaniel.github.io/devops-mini-app/

## 10. Hibakezelés

### 10.1. A pipeline nem indul

- Ellenőrizd, hogy a workflow fájl a `.github/workflows` könyvtárban van.
- Ellenőrizd, hogy a `main` ág a megfelelő repositoryba kerül.
- A GitHub Actions felületén indítsd kézzel a workflow-t.

### 10.2. A deploy 404 hibát ad

- Ellenőrizd a **Settings → Pages** menüpontban, hogy a forrás
  **GitHub Actions**.
- Ellenőrizd, hogy a `deploy` job a megfelelő eseményre fut.
- Ellenőrizd a GitHub Actions logban a `actions/deploy-pages` lépést.

### 10.3. A feladatok nem maradnak meg

- Ellenőrizd, hogy ugyanabban a böngészőben és ugyanazon az oldalon nyitod meg
  az alkalmazást.
- A böngésző adatainak törlése eltávolítja a `localStorage` tartalmát.
- A feladatok nem megosztottak különböző böngészők vagy eszközök között.

## 11. Tartalomjegyzék a feltöltött csomagban

A ZIP csomag tartalmazza:

- a teljes alkalmazásforráskódot;
- a teszteket;
- a build- és szerverkódot;
- a package és lock konfigurációkat;
- a GitHub Actions pipeline definícióját;
- a részletes dokumentációt;
- a kész `dist` telepítési artifactot;
- a `.gitignore` konfigurációt.
