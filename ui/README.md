# Homi UI

The `ui` folder contains the responsive Next.js and TypeScript frontend for the quote request app. It currently uses sample requests and browser state while the API is built.

## Setup

From this folder, install dependencies and start the development server:

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```powershell
npm run dev
npm run lint
npm run build
```

The request form validates its fields, adds requests to the list, and supports searching and filtering by category. Requests reset when the page is refreshed until the API integration is added.
