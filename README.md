# UNIVERSE v0.2 - your dashboard behind a secure login

1. Copy your 3 prototype files (index.html, styles.css, app.js) into the `old` folder.
2. Copy `.env.example` to `.env` and fill in your Nhost subdomain and region.
3. In the VS Code terminal:
   npm install @nhost/nhost-js
   npm install -D vite@5
   npm run merge
   npm run dev
4. Open http://localhost:5173 in Firefox or Safari.

Nhost (Auth -> Settings): Client URL http://localhost:5173 and Allowed Redirect URL http://localhost:5173/**

Go live: npm run build, then drag the `dist` folder onto app.netlify.com/drop and update the Nhost Client URL.
