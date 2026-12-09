import { clearTokens } from "./api";

export function isAuthenticated() {
  return Boolean(sessionStorage.getItem("scicom-access-token"));
}

export function signOut() {
  clearTokens();
}
