function MessageBubble({ message }) {
    const rowClass =
        message.sender === "user"
            ? "message-row user-message-row"
            : "message-row bot-message-row";

    const bubbleClass =
        message.sender === "user"
            ? "message-bubble user-message"
            : "message-bubble bot-message";

    return (
        <div className={rowClass}>
            <div className={bubbleClass}>
                <p>{message.text}</p>
                <span className="message-time">
                    {message.timestamp}
                </span>
            </div>
        </div>
    );
}

export default MessageBubble;