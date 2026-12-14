const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");
const ACCESS_TOKEN_KEY = "scicom-access-token";
const REFRESH_TOKEN_KEY = "scicom-refresh-token";
const CURRENT_USER_KEY = "scicom-current-user";

export interface AuthenticatedUser {
  id: number;
  email: string;
  name: string;
}

export interface PublicationRecord {
  id: number | string;
  title: string;
  description: string;
  image: string;
  date: string;
  kind: string;
  channel: string;
  published_at?: string | null;
  is_published?: boolean;
  is_scheduled?: boolean;
}

interface PublicationPage {
  results: PublicationRecord[];
  next: string | null;
}

interface TokenPair {
  access: string;
  refresh: string;
  user?: AuthenticatedUser;
}

interface ApiErrorBody {
  detail?: string;
}

class ApiRequestError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  accessToken?: string | null,
): Promise<T> {
  const headers = new Headers(options.headers);
  const isFormDataBody =
    typeof FormData !== "undefined" && options.body instanceof FormData;
  if (isFormDataBody) {
    headers.delete("Content-Type");
  } else if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const token = accessToken === null
    ? null
    : accessToken ?? sessionStorage.getItem(ACCESS_TOKEN_KEY);
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Le serveur Django ne répond pas. Démarrez-le sur le port 8000 puis réessayez.",
        { cause: error },
      );
    }
    throw error;
  }
  if (!response.ok) {
    let message = `La requête a échoué (${response.status}).`;
    try {
      const body = await response.json() as ApiErrorBody;
      if (typeof body.detail === "string") message = body.detail;
    } catch {
      // Keep the HTTP status message when the server does not return JSON.
    }
    if (
      (response.status === 502 || response.status === 504) &&
      message === `La requête a échoué (${response.status}).`
    ) {
      message = `Le service est temporairement indisponible (HTTP ${response.status}). Réessayez plus tard.`;
    }
    throw new ApiRequestError(message, response.status);
  }
  return response.json() as Promise<T>;
}

export async function signInWithPassword(email: string, password: string) {
  return request<TokenPair>("/auth/login/", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  }, null);
}

export function saveTokenPair(tokens: TokenPair) {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
  if (tokens.user) sessionStorage.setItem(CURRENT_USER_KEY, JSON.stringify(tokens.user));
}

export function clearTokens() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser(): AuthenticatedUser | null {
  const serializedUser = sessionStorage.getItem(CURRENT_USER_KEY);
  if (!serializedUser) return null;
  try {
    const user: unknown = JSON.parse(serializedUser);
    if (
      typeof user === "object" &&
      user !== null &&
      "id" in user &&
      typeof user.id === "number" &&
      "email" in user &&
      typeof user.email === "string" &&
      "name" in user &&
      typeof user.name === "string"
    ) {
      return { id: user.id, email: user.email, name: user.name };
    }
    return null;
  } catch {
    return null;
  }
}

async function refreshAccessToken(): Promise<string | null> {
  const refresh = sessionStorage.getItem(REFRESH_TOKEN_KEY);
  if (!refresh) return null;
  try {
    const tokens = await request<{ access: string; refresh?: string }>(
      "/auth/token/refresh/",
      { method: "POST", body: JSON.stringify({ refresh }) },
      null,
    );
    sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.access);
    if (tokens.refresh) sessionStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh);
    return tokens.access;
  } catch {
    clearTokens();
    return null;
  }
}

export async function authenticatedRequest<T>(
  path: string,
  options: RequestInit = {},
  initialToken?: string,
): Promise<T> {
  try {
    return await request<T>(path, options, initialToken);
  } catch (error) {
    if (!(error instanceof ApiRequestError) || error.status !== 401) throw error;
    const renewedToken = await refreshAccessToken();
    if (!renewedToken) throw error;
    return request<T>(path, options, renewedToken);
  }
}

export async function fetchPublications(managed = false): Promise<PublicationRecord[]> {
  const publications: PublicationRecord[] = [];
  let nextPath: string | null = managed ? "/publications/managed/" : "/publications/";
  const apiUrl = new URL(API_BASE_URL, window.location.origin);

  while (nextPath) {
    const page: PublicationPage = managed
      ? await authenticatedRequest<PublicationPage>(nextPath)
      : await request<PublicationPage>(nextPath);
    publications.push(...page.results);
    if (!page.next) {
      nextPath = null;
      continue;
    }

    const nextUrl: URL = new URL(page.next, window.location.origin);
    if (
      nextUrl.origin !== apiUrl.origin ||
      !nextUrl.pathname.startsWith(`${apiUrl.pathname}/`)
    ) {
      throw new Error("Le serveur a renvoyé un lien de pagination invalide.");
    }
    nextPath = `${nextUrl.pathname.slice(apiUrl.pathname.length)}${nextUrl.search}`;
  }

  return publications;
}

export async function createPublication(
  publication: {
    title: string;
    description: string;
    kind: string;
    channel: string;
    image_url?: string;
    published_at?: string;
  },
  imageUpload?: File | null,
) {
  const body = imageUpload
    ? (() => {
        const formData = new FormData();
        Object.entries(publication).forEach(([key, value]) => {
          if (value !== undefined) formData.append(key, value);
        });
        formData.append("image_upload", imageUpload);
        return formData;
      })()
    : JSON.stringify(publication);
  return authenticatedRequest<PublicationRecord>("/publications/", {
    method: "POST",
    body,
  });
}

export async function sendAssistantMessage(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }>,
) {
  return authenticatedRequest<{ answer: string }>("/assistant/chat/", {
    method: "POST",
    body: JSON.stringify({ message, history }),
  });
}

export async function importLegacyPublications(
  publications: unknown[],
  accessToken: string,
) {
  return request<{ imported: number }>(
    "/publications/import-legacy/",
    { method: "POST", body: JSON.stringify(publications) },
    accessToken,
  );
}
