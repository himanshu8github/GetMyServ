# Homi UI

The `ui` folder contains the responsive Next.js and TypeScript frontend for the quote request app. It currently uses sample requests and browser state while the API is built.

## Pages

- `/requests` contains the request list, category filters, search, and create-request form.
- `/how-it-works` explains the quote process.
- `/help` provides frequently asked questions and a support contact.
- `/` redirects to `/requests`.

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
