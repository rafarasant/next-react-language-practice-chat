const API_BASE = "http://localhost:8000/llmtalk/internal/chat";

/**
 * Fetches the chat messages from the Django backend.
 *
 * - Sends a GET request to the `/chat/` endpoint
 * - Includes cookies (session + CSRF) so Django knows who the user is
 * - Returns the raw response body as text
 *
 * We use `res.text()` because the Django view may still be returning
 * rendered HTML instead of JSON.
 */
export async function fetchMessages() {
  const res = await fetch(`${API_BASE}/chat/`, {
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch messages");
  }

  return res.json();
}

/**
 * Sends a chat message to the Next.js API route.
 */
export async function sendMessage(message: string, history: any[]) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history })
  });

  if (!res.ok) throw new Error("Failed to send message");

  return res.json();
}

/**
 * Logs the current user out of the Django session.
 *
 * - Sends a POST request to `/logout/`
 * - Includes cookies so Django knows which session to terminate
 * - Includes CSRF token because logout mutates server state
 *
 * After this, Django will invalidate the session.
 */
export async function logout(csrfToken: string) {
  await fetch(`${API_BASE}/logout/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "X-CSRFToken": csrfToken,
    },
  });
}