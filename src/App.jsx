import { useRef, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import SuggestedPrompts from "./components/SuggestedPrompts";
import ChatWindow from "./components/ChatWindow";
import getCurrentTime from "./utils/getCurrentTime";
import generateBotResponse from "./utils/generateBotResponse";

const welcomeMessage = {
    id: 1,
    sender: "bot",
    text: "Hello. I am DevHelper AI. Ask me about React, JavaScript, HTML, CSS, Git, debugging, or study strategies.",
    timestamp: "Ready to help"
};

function App() {
    const [messages, setMessages] = useState([welcomeMessage]);
    const [input, setInput] = useState("");
    const [error, setError] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const nextMessageId = useRef(2);

    function createMessage(sender, text) {
        const newMessage = {
            id: nextMessageId.current,
            sender,
            text,
            timestamp: getCurrentTime()
        };

        nextMessageId.current += 1;

        return newMessage;
    }

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedInput = input.trim();

        if (!trimmedInput) {
            setError("Please enter a message.");
            return;
        }

        if (trimmedInput.length > 200) {
            setError("Messages must be 200 characters or fewer.");
            return;
        }

        const userMessage = createMessage("user", trimmedInput);

        setMessages((previousMessages) => [
            ...previousMessages,
            userMessage
        ]);

        setInput("");
        setError("");
        setIsTyping(true);

        window.setTimeout(() => {
            const responseText =
                generateBotResponse(trimmedInput);

            const botMessage = createMessage(
                "bot",
                responseText
            );

            setMessages((previousMessages) => [
                ...previousMessages,
                botMessage
            ]);

            setIsTyping(false);
        }, 900);
    }

    function handlePromptSelect(prompt) {
        if (isTyping) {
            return;
        }

        setInput(prompt);
        setError("");
    }

    function handleClearChat() {
        setMessages([welcomeMessage]);
        setInput("");
        setError("");
        nextMessageId.current = 2;
    }

    return (
        <div className="app-shell">
            <Header />

            <main className="app-layout">
                <SuggestedPrompts
                    onPromptSelect={handlePromptSelect}
                />

                <ChatWindow
                    messages={messages}
                    input={input}
                    error={error}
                    isTyping={isTyping}
                    onInputChange={setInput}
                    onSubmit={handleSubmit}
                    onClearChat={handleClearChat}
                />
            </main>
        </div>
    );
}

export default App;