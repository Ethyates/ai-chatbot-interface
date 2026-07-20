function Header() {
    return (
        <header className="app-header">
            <div>
                <h1>DevHelper AI</h1>
                <p>Professional programming support chatbot</p>
            </div>

            <div className="status-indicator">
                <span className="status-dot"></span>
                <span>Online</span>
            </div>
        </header>
    );
}

export default Header;