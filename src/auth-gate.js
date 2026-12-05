import { signUp, signIn, getUser } from "./auth.js";

let mode = "signin";
let onSignedIn = () => {};
const gate = document.createElement("div");
gate.id = "auth-gate";
document.body.appendChild(gate);

function unlock(user) {
  document.body.classList.remove("auth-locked");
  gate.innerHTML = "";
  onSignedIn(user);
}

function render(notice = "", type = "") {
  const up = mode === "signup";
  gate.innerHTML = `
    <div class="brand auth-brand">
      <img class="brand-mark" src="/icon-192.png" alt="">
      <span class="brand-name">UNIVERSE<span class="brand-period">.</span></span>
    </div>
    <section class="auth-card" aria-labelledby="authTitle">
      <p class="eyebrow">${up ? "JOIN YOUR UNIVERSE" : "WELCOME BACK"}</p>
      <h1 id="authTitle">${up ? "Create your account" : "Sign in"}</h1>
      <p class="muted auth-sub">${up ? "One account for your whole university life." : "Continue to your university world."}</p>
      <form id="authForm" novalidate>
        ${up ? `<label class="auth-label">Full name<input name="name" autocomplete="name" required></label>` : ""}
        <label class="auth-label">Email<input name="email" type="email" inputmode="email" autocomplete="email" required></label>
        <label class="auth-label">Password<input name="password" type="password" minlength="9" autocomplete="${up ? "new-password" : "current-password"}" required></label>
        ${up ? `<p class="auth-hint">At least 9 characters.</p>` : ""}
        <p id="authMsg" class="auth-msg ${type}" role="status" aria-live="polite"></p>
        <button class="primary-button auth-submit" type="submit">${up ? "Create account" : "Sign in"}</button>
      </form>
      <p class="auth-switch">${up ? "Already registered?" : "New to UNIVERSE?"}
        <button class="text-button" id="authSwitch" type="button">${up ? "Sign in" : "Create an account"}</button></p>
    </section>`;

  const msg = document.getElementById("authMsg");
  msg.textContent = notice;

  document.getElementById("authSwitch").onclick = () => { mode = up ? "signin" : "signup"; render(); };

  const form = document.getElementById("authForm");
  const btn = form.querySelector(".auth-submit");
  const fail = (t) => { msg.className = "auth-msg error"; msg.textContent = t; };

  form.onsubmit = async (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const email = String(d.get("email") || "").trim();
    const password = String(d.get("password") || "");
    const name = String(d.get("name") || "").trim();

    if (up && !name) return fail("Enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return fail("Enter a valid email address.");
    if (password.length < 9) return fail("Password must be at least 9 characters.");

    btn.disabled = true;
    btn.textContent = up ? "Creating account…" : "Signing in…";
    msg.className = "auth-msg"; msg.textContent = "";

    const res = up ? await signUp({ email, password, displayName: name }) : await signIn(email, password);

    if (!res.ok) {
      btn.disabled = false;
      btn.textContent = up ? "Create account" : "Sign in";
      return fail(res.message);
    }
    if (up && res.needsVerification) {
      mode = "signin";
      return render("Account created. Open the verification link we emailed you, then sign in.", "ok");
    }
    const user = getUser();
    if (user) unlock(user); else { btn.disabled = false; fail("Signed in, but no session was returned. Please try again."); }
  };
}

export function initGate(callback) {
  onSignedIn = callback;
  const user = getUser();
  if (user) unlock(user); else render();
}
