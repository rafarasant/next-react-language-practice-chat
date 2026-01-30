import { useState } from "react";
import { sendMessage } from "@/services/chatApi";

/**
 * Input form for sending new chat messages.
 *
 * - Manages textarea state locally
 * - Sends the message to Django when submitted
 * - Clears the input after sending
 * - Triggers a refresh of the message list
 *
 * @param onSend - Callback function to reload messages
 */
export default function ChatInput({ onSend, disabled }: any) {
    const [text, setText] = useState("");

    function handleSubmit(e: any) {
        e.preventDefault();
        if (!text.trim()) return;
        onSend(text);
        setText("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your message..."
                disabled={disabled}
            />
            <button type="submit" disabled={disabled}>Send</button>
        </form>
    );
}