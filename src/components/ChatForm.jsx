function ChatForm({
    input,
    error,
    isTyping,
    onInputChange,
    onSubmit
}) {
    const sendDisabled = isTyping || !input.trim();

    return (
        <form className="chat-form" onSubmit={onSubmit}>
            <div className="input-group">
                <label htmlFor="messageInput">Message</label>

                <textarea
                    id="messageInput"
                    name="messageInput"
                    placeholder="Type your programming question..."
                    rows="3"
                    value={input}
                    maxLength="200"
                    disabled={isTyping}
                    onChange={(event) =>
                        onInputChange(event.target.value)
                    }
                />

                <div className="form-details">
                    <span className={error ? "form-error" : ""}>
                        {error ||
                            (isTyping
                                ? "DevHelper is preparing a response."
                                : "Enter a message to begin.")}
                    </span>

                    <span
                        className={
                            input.length > 200
                                ? "character-limit-error"
                                : ""
                        }
                    >
                        {input.length} / 200
                    </span>
                </div>
            </div>

            <button
                type="submit"
                className="primary-button"
                disabled={sendDisabled}
            >
                {isTyping ? "Responding..." : "Send Message"}
            </button>
        </form>
    );
}

export default ChatForm;