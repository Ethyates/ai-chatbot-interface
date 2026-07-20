import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

function MessageList({ messages, isTyping }) {
    const messageEndRef = useRef(null);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, isTyping]);

    return (
        <>
            {messages.map((message) => (
                <MessageBubble
                    key={message.id}
                    message={message}
                />
            ))}

            {isTyping && <TypingIndicator />}

            <div ref={messageEndRef}></div>
        </>
    );
}

export default MessageList;