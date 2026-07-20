const prompts = [
    "What is React?",
    "Explain JavaScript arrays.",
    "How do Git branches work?",
    "Help me debug an error.",
    "Give me a study tip."
];

function SuggestedPrompts({ onPromptSelect }) {
    return (
        <aside className="suggested-prompts">
            <div className="section-heading">
                <p className="section-label">Quick Start</p>
                <h2>Suggested Prompts</h2>
            </div>

            <div className="prompt-list">
                {prompts.map((prompt) => (
                    <button
                        key={prompt}
                        type="button"
                        onClick={() => onPromptSelect(prompt)}
                    >
                        {prompt}
                    </button>
                ))}
            </div>
        </aside>
    );
}

export default SuggestedPrompts;