export const ACCESS_TOKEN_COOKIE = "settlix_access_token";

export function getAccessToken(): string | null {
  if (typeof document === "undefined") return null;
  const prefix = ACCESS_TOKEN_COOKIE + "=";
  const cookie = document.cookie
    .split(/;\s*/)
    .find((item) => item.startsWith(prefix));
  if (!cookie) return null;
  try {
    return decodeURIComponent(cookie.slice(prefix.length)) || null;
  } catch {
    return null;
  }
}

function writeToken(token: string): void {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const expiry = token ? "" : "; Max-Age=0";
  document.cookie = `${ACCESS_TOKEN_COOKIE}=${encodeURIComponent(token)}; Path=/; SameSite=Lax${secure}${expiry}`;
}

export function setAccessToken(token: string): void {
  writeToken(token);
}

export function clearAccessToken(): void {
  writeToken("");
}
