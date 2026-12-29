# Homi UI

The `ui` folder contains the responsive Next.js and TypeScript frontend for the quote request app. It loads requests and quote counts from the NestJS API and saves new requests to MySQL through the API.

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

Start the API in a second terminal first. The default API URL is `http://localhost:3001`; override it with `NEXT_PUBLIC_API_URL` when needed.

## Available scripts

```powershell
npm run dev
npm run lint
npm run build
```

The request form loads supported currencies from the API, validates its fields, persists new requests, and supports searching and server-side category filtering. Loading, API connection, and validation errors are shown in the page.

## Screenshots

### Requests

![Requests page on desktop](./public/screenshots/requests-desktop.png)

![Requests page on mobile](./public/screenshots/requests-mobile.png)

### How it works

![How it works page on desktop](./public/screenshots/how-it-works-desktop.png)

![How it works page on mobile](./public/screenshots/how-it-works-mobile.png)

### Help center

![Help center page on desktop](./public/screenshots/help-desktop.png)

![Help center page on mobile](./public/screenshots/help-mobile.png)
