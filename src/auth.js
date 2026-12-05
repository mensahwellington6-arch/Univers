import { nhost } from "./nhost.js";

function messageFrom(err) {
  return err?.body?.message || err?.message || "Something went wrong. Please try again.";
}

export async function signUp({ email, password, displayName }) {
  try {
    const res = await nhost.auth.signUpEmailPassword({
      email,
      password,
      options: { displayName },
    });
    // No session means Nhost is waiting for the email to be verified.
    const hasSession = Boolean(res?.body?.session);
    return { ok: true, needsVerification: !hasSession };
  } catch (err) {
    console.error("signUp failed", err);
    return { ok: false, message: messageFrom(err) };
  }
}

export async function signIn(email, password) {
  try {
    await nhost.auth.signInEmailPassword({ email, password });
    return { ok: true };
  } catch (err) {
    console.error("signIn failed", err);
    return { ok: false, message: messageFrom(err) };
  }
}

export async function signOut() {
  try {
    const session = nhost.getUserSession();
    await nhost.auth.signOut({ refreshToken: session?.refreshToken });
  } catch (err) {
    console.error("signOut failed", err);
  }
}

export function getUser() {
  try {
    return nhost.getUserSession()?.user ?? null;
  } catch {
    return null;
  }
}
