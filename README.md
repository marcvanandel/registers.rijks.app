# registers.rijks.app

Landingspagina voor **[registers.rijks.app](https://registers.rijks.app)** — een overzicht van bronnen en initiatieven rondom registers van de Nederlandse overheid.

Dit is een open source initiatief. Iedereen kan _cards_ rondom registers toevoegen of aanpassen via een pull request.

## Tech stack

- **React** — UI framework
- **Vite** — build tool en dev server
- **TypeScript** — type checking
- **pnpm** — package manager
- Node.js versie: zie [`.tool-versions`](./.tool-versions)

## Aan de slag

### Vereisten

- Node.js (zie `.tool-versions` voor de aanbevolen versie, bijv. via [asdf](https://asdf-vm.com/) of [nvm](https://github.com/nvm-sh/nvm))
- pnpm

### Installeren

```bash
pnpm install
```

### Ontwikkelen

```bash
pnpm run dev
```

Open [http://localhost:5173](http://localhost:5173) in je browser.

### Bouwen voor productie

```bash
pnpm run build
```

De output staat in de `dist/` map.

### Preview van de productie build

```bash
pnpm run preview
```

## Een register onderwerp toevoegen

Onderwerpen rondom registers worden beheerd in [`src/cards.json`](./src/cards.json). Voeg een nieuw object toe aan de array:

```json
{
  "title": "Naam van het registeronderwerp",
  "description": "Korte omschrijving van het onderwerp.",
  "url": "https://voorbeeld.nl",
  "disabled": false
}
```

Zet `"disabled": true` als het onderwerp nog niet beschikbaar is. De kaart wordt dan grijs weergegeven.

Dien je wijziging in via een pull request.

## Licentie

Dit project valt onder de [MIT-licentie](./LICENSE).
