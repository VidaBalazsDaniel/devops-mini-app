# Feltöltési csomag tartalma

Ez a dokumentum a Neptun rendszerbe feltöltött csomag tartalmát írja le.

## Csomag

- Fájlnév: `devops-mini-app-neptun.zip`
- Éles alkalmazás: https://vidabalazsdaniel.github.io/devops-mini-app/
- Repository: https://github.com/VidaBalazsDaniel/devops-mini-app

## Fő elemek

| Útvonal | Tartalom |
| --- | --- |
| `docs/DOKUMENTACIO.md` | Részletes magyar projekt-dokumentáció |
| `src/` | Alkalmazásforrás |
| `test/` | Automatizált üzleti logikai tesztek |
| `scripts/` | Build és helyi szerver |
| `.github/workflows/ci-cd.yml` | GitHub Actions CI/CD pipeline |
| `dist/` | Kész telepítési artifact |
| `package.json` | npm parancsok és projektmetaadat |
| `package-lock.json` | Reprodukálható függőségi állapot |
| `README.md` | Rövid használati útmutató |

## Ellenőrzés

Az alkalmazás a csomagban szereplő `dist` könyvtárból bármely statikus
webszerveren kiszolgálható. A forrásból történő újraépítéshez:

```powershell
npm ci
npm test
npm run build
npm start
```
