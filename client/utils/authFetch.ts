/** Send the current admin session only to this application's own origin. */
export function authFetch(input: RequestInfo | URL, init: RequestInit = {}) {
  const headers = new Headers(
    init.headers ?? (input instanceof Request ? input.headers : undefined),
  );
  const target = new URL(
    input instanceof Request ? input.url : String(input),
    window.location.origin,
  );
  if (
    target.origin === window.location.origin &&
    !headers.has("Authorization")
  ) {
    try {
      const session = JSON.parse(
        localStorage.getItem("adminSession") || "null",
      );
      if (session?.token && session.expiresAt > Date.now())
        headers.set("Authorization", `Bearer ${session.token}`);
    } catch {
      /* An invalid session is handled by the normal sign-in flow. */
    }
  }
  return fetch(input, { ...init, headers });
}
