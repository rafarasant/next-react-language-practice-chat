"use client";

import { useEffect, useRef, useState } from "react";
import MessageList from "@/components/MessageList";
import ChatInput from "@/components/ChatInput";
import { fetchMessages } from "@/services/chatApi";
import { Message } from "@/types/chat";
import { sendMessage } from "@/services/chatApi";


/**
 * Main chat page.
 *
 * - Loads messages from the Django backend
 * - Stores messages in React state
 * - Passes data and callbacks to child components
 */
export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  // Reference to the bottom of the chat
  const bottomRef = useRef<HTMLDivElement | null>(null);

  /**
   * Runs every time `messages` changes.
   *
   * This automatically scrolls the chat
   * to the last message.
   */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(textValue: string) {
    const now = new Date().toISOString();

    // 1. Create a message object matching your Message type
    const userMsg: Message = {
      role: "user",
      text: textValue,
      timestamp: now
    };

    // Update UI immediately
    setMessages((prev) => [...prev, userMsg]);

    setIsLoading(true);
    try {
      // 2. Prepare history for the backend
      // Note: The Django Internal API (Groq) expects history items to have 'content'
      const historyForBackend = messages.map(m => ({
        role: m.role,
        content: m.text
      }));

      // 3. Call your API route
      const response = await sendMessage(textValue, historyForBackend);

      // 4. Create the Assistent message with its own timstamp
      const assistantMsg: Message = {
        role: "assistant",
        text: response.content, // backend returns { "content": "..." }
        timestamp: now
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Failed to send message:", err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="chat-wrapper">
      <div className="messages">
        <MessageList messages={messages} />
        {/* Invisible element used as scroll target */}
        <div ref={bottomRef} />
      </div>
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}

/**
 * Reads a cookie value by name.
 *
 * Used to extract the CSRF token from browser cookies,
 * which Django sets automatically.
 *
 * @param name - Cookie name (e.g. "csrftoken")
 * @returns Cookie value or undefined if not found
 */
function getCookie(name: string): string | undefined {
  const cookieRow = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`)); // Adicionado '=' para evitar nomes parciais

  return cookieRow ? decodeURIComponent(cookieRow.split("=")[1]) : undefined;
}