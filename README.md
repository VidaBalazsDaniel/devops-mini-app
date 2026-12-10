# DevOps Taskboard

Egyszerű, dependency-mentes feladatkezelő mini alkalmazás. Az alkalmazás nyitott és
elkészült feladatokat kezel, szűrhető listát biztosít, és a feladatokat böngészőben
menti.

## Helyi futtatás

```powershell
npm test
npm run build
npm start
```

Az alkalmazás ezután a `http://localhost:8080` címen érhető el.

## CI/CD

A GitHub Actions workflow minden pull request esetén futtatja a teszteket és a
buildet. A `main` ágra történő push után a sikeres buildből készülő `dist`
artifact GitHub Pages-re kerül.

A repository beállításainál a **Settings → Pages → Build and deployment** résznél
válassza a **GitHub Actions** forrását. A workflow első sikeres futása után a
telepített alkalmazás URL-je a workflow `deploy` lépésének környezetében jelenik meg.

## Dokumentáció

A részletes projektleírás, az architektúra, a tesztelés, a CI/CD folyamat és a
telepítés részletes útmutatója a [docs/DOKUMENTACIO.md](docs/DOKUMENTACIO.md)
fájlban található.
