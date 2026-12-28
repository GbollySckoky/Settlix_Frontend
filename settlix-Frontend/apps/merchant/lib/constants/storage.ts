export const ACCESS_TOKEN_COOKIE = "settlix_merchant_access_token";

export function getAccessToken(): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${ACCESS_TOKEN_COOKIE}=`;
  const value = document.cookie
    .split(/;\s*/)
    .find((cookie) => cookie.startsWith(prefix));
  if (!value) return null;
  try {
    return decodeURIComponent(value.slice(prefix.length)) || null;
  } catch {
    return null;
  }
}

function writeToken(token: string) {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const expiry = token ? "" : "; Max-Age=0";
  document.cookie = `${ACCESS_TOKEN_COOKIE}=${encodeURIComponent(token)}; Path=/; SameSite=Lax${secure}${expiry}`;
}

export function setAccessToken(token: string) {
  writeToken(token);
}

export function clearAccessToken() {
  writeToken("");
}
