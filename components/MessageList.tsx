import MessageItem from "./MessageItem";

export default function MessageList({ messages }: any){
    if (!messages.length) {
        return <p className="empty-state">No messages yet.</p>
    }

    return (
        <>
        {messages.map((m: any, i: number) => (
            <MessageItem key={i} message={m} />
        ))}
        </>
    );
};