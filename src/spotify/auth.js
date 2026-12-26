const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID;
const redirectUri = "http://127.0.0.1:5173/";

const base64url = (bytes) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");

export async function login() {
  const verifier = base64url(crypto.getRandomValues(new Uint8Array(64)));
  localStorage.setItem("verifier", verifier);
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier));
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri,
    scope: "user-read-currently-playing",
    code_challenge_method: "S256",
    code_challenge: base64url(new Uint8Array(hash)),
  });
  window.location.href = `https://accounts.spotify.com/authorize?${params}`;
}

let request;
export function getToken() {
  request ??= fetchToken();   // the code works only once
  return request;
}

async function fetchToken() {
  const code = new URLSearchParams(window.location.search).get("code");
  if (!code) return sessionStorage.getItem("token");

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: clientId,
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      code_verifier: localStorage.getItem("verifier"),
    }),
  });
  const data = await res.json();
  window.history.replaceState({}, "", "/");
  if (!data.access_token) return null;
  sessionStorage.setItem("token", data.access_token);
  return data.access_token;
}