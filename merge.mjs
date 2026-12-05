// Merges your prototype (old/index.html, old/styles.css, old/app.js) with the Nhost login gate.
import fs from "node:fs";

function read(name) {
  const p = `old/${name}`;
  if (!fs.existsSync(p)) { console.error(`\nMissing file: ${p}\nCopy your index.html, styles.css and app.js into the "old" folder first.\n`); process.exit(1); }
  return fs.readFileSync(p, "utf8");
}
function swap(src, from, to, label) {
  if (!src.includes(from)) { console.error(`\nCould not find "${label}" in your file. Send me this message.\n`); process.exit(1); }
  return src.replace(from, () => to);
}

let html = read("index.html");
const css = read("styles.css");
let js = read("app.js");

html = swap(html, '<meta name="theme-color" content="#0d0d0f">',
`<meta name="theme-color" content="#0d0d0f">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">`, "theme-color meta");
html = swap(html, '<link rel="stylesheet" href="styles.css">',
  '<link rel="stylesheet" href="styles.css">\n  <link rel="stylesheet" href="/src/auth.css">', "styles.css link");

html = swap(html, "<body>", '<body class="auth-locked">', "<body>");
html = swap(html, '<script src="app.js"></script>', '<script type="module" src="/src/main.js"></script>', "app.js script tag");
html = swap(html, "This version stores demo preferences and profile details in your browser. It does not provide real authentication, secure cloud storage, university verification or production-grade privacy controls. Do not enter real passwords, student ID numbers or confidential information.",
  "Your sign-in is handled by secure Nhost authentication. Posts, communities and profile details are still stored only in this browser until the database is connected, and university verification is not active yet. Do not enter student ID numbers or confidential information.", "privacy notice text");
html = swap(html, '<div class="settings-layout">',
`<div class="settings-layout">
            <section class="content-panel settings-panel">
              <div class="settings-heading"><span class="settings-icon">◎</span><div><h3>Account</h3><p id="accountEmail">Signed in</p></div></div>
              <div class="setting-row"><div><strong>Signed in securely</strong><small>Sign out to switch accounts or protect a shared device.</small></div><button class="secondary-button" id="signOutButton" type="button">Sign out</button></div>
            </section>`, "settings layout");

js = swap(js, 'theme: saved.theme || "dark",', 'accountId: saved.accountId || "",\n  theme: saved.theme || "dark",', "state theme line");
js = swap(js, "initialiseApp();",
`initialiseApp();

/* ---------- ACCOUNT (added by the Nhost merge) ---------- */
export function setAccount(user) {
  if (!user) return;
  if (state.accountId !== user.id) {
    // A different account on this browser: start with fresh demo data.
    state.accountId = user.id;
    state.name = user.displayName || "UNIVERSE Student";
    state.role = "Student";
    state.university = "";
    state.programme = "";
    state.bio = "Your story in the university universe starts here.";
    state.joinedCommunities = [];
    state.posts = [];
    state.likedPosts = [];
    saveData();
    updateProfileDisplay();
    renderPosts();
    renderHomeFeed();
    renderCommunities();
    renderSuggestedCommunities();
  }
}`, "initialiseApp() call");

fs.writeFileSync("index.html", html);
fs.writeFileSync("styles.css", css);
fs.writeFileSync("app.js", js);
console.log("\nMerged. Created index.html, styles.css and app.js.\nNext: npm run dev\n");
