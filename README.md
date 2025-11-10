# Postcard-Generator-with-the-Google-Maps-API

React / Vite version
--------------------

This workspace now contains a minimal React app (Vite) that uses an env var to provide the Google Maps key at build-time. The app uses the Maps Embed API inside an iframe and reads the key from `import.meta.env.VITE_GOOGLE_MAPS_API_KEY`.

Quick start:

1. Copy `.env.example` -> `.env` and set your key:

```bash
cp .env.example .env
# edit .env and set VITE_GOOGLE_MAPS_API_KEY=AIza...your_key
```

2. Install and run dev server:

```bash
npm install
npm run dev
# open http://localhost:5173
```

3. To build a static bundle (key not committed) and preview:

```bash
npm run build
npm run preview
```

Notes:
- Do NOT commit your `.env` file. Add/remove allowed referrers in Google Cloud Console to secure the key.
- The app currently uses the Maps Embed API inside an iframe for simplicity. If you want full Maps JavaScript features, we can add a client loader that reads the same env var and initializes the JS API.
