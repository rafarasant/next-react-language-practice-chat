/**
 * Represents a single chat message exchanged in the conversation.
 *
 * This shape must match exactly what the Django backend returns.
 */
export type Message = {
  role: "user" | "assistant";
  text: string;
  timestamp: string;
};
