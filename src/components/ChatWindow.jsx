import MessageList from "./MessageList";
import ChatForm from "./ChatForm";

function ChatWindow({
    messages,
    input,
    error,
    isTyping,
    onInputChange,
    onSubmit,
    onClearChat
}) {
    return (
        <section className="chat-window">
            <div className="chat-window-header">
                <div>
                    <p className="section-label">DevHelper AI</p>
                    <h2>Conversation</h2>
                </div>

                <button
                    type="button"
                    className="secondary-button"
                    onClick={onClearChat}
                    disabled={isTyping}
                >
                    Clear Chat
                </button>
            </div>

            <div className="chat-messages">
                <MessageList
                    messages={messages}
                    isTyping={isTyping}
                />
            </div>

            <ChatForm
                input={input}
                error={error}
                isTyping={isTyping}
                onInputChange={onInputChange}
                onSubmit={onSubmit}
            />
        </section>
    );
}

export default ChatWindow;