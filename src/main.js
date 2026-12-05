import { setAccount } from "../app.js";
import { initGate } from "./auth-gate.js";
import { signOut } from "./auth.js";

initGate((user) => {
  setAccount(user);
  const email = document.getElementById("accountEmail");
  if (email) email.textContent = user?.email || "Signed in";
});

const out = document.getElementById("signOutButton");
if (out) out.onclick = async () => { await signOut(); location.reload(); };
