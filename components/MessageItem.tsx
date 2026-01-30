/**
 * Renders a single chat message.
 *
 * - Applies a different style depending on the message role
 *   (user or assistant)
 * - Displays sender name, message text, and timestamp
 *
 * @param message - A single message object from the backend
 */
export default function MessageItem({ message }: any) {
    return (  
     <div className={`message ${message.role}`}>
      <div className="message-header">
        {message.role === "assistant" ? "Assistant" : "You"}
      </div>
      <div className="message-text">{message.text}</div>
      <div className="message-timestamp">{message.timestamp}</div>
    </div>
    )
};