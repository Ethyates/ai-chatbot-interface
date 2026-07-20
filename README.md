# DevHelper AI Chatbot Interface

DevHelper AI is a React-based chatbot interface that provides simulated responses to common programming questions. The application uses predefined keyword matching rather than a live artificial intelligence API.

The project was created as a front-end React assignment focused on component organization, state management, controlled forms, validation, event handling, conditional rendering, and custom CSS.

## Features

* Clean, responsive chatbot interface
* Controlled message input
* Form submission using `onSubmit`
* Empty-message and character-limit validation
* User and bot messages stored in React state
* Simulated chatbot responses based on keywords
* Randomized responses for supported topics
* Fallback responses for unsupported questions
* Animated typing indicator
* Suggested prompt buttons
* Automatic scrolling to the newest message
* Clear Chat button
* Character counter
* Responsive layout for smaller screens

## Supported Topics

DevHelper can respond to questions involving:

* React
* JSX
* Components
* `useState`
* JavaScript
* Arrays
* Functions
* Variables
* HTML
* Semantic HTML
* CSS
* Flexbox
* CSS Grid
* Responsive design
* Git
* GitHub
* Branches
* Commits
* Merging
* Debugging
* Study strategies
* Portfolio projects

## Technologies Used

* React
* Vite
* JavaScript
* JSX
* CSS
* HTML

## Project Structure

```text
ai-chatbot-interface/
├── node_modules/
├── src/
│   ├── components/
│   │   ├── ChatForm.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── Header.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── MessageList.jsx
│   │   ├── SuggestedPrompts.jsx
│   │   └── TypingIndicator.jsx
│   ├── data/
│   │   └── botResponses.js
│   ├── utils/
│   │   ├── generateBotResponse.js
│   │   └── getCurrentTime.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## How It Works

The application stores the conversation in a `messages` state array. Each message contains an ID, sender, text, and timestamp.

When a user submits a valid message:

1. The user message is added to the conversation.
2. The typing indicator is displayed.
3. The message is normalized and checked for matching keywords.
4. A response is selected from the matching response group.
5. The bot message is added to the conversation after a short delay.
6. The chat automatically scrolls to the newest message.

If no matching keyword is found, the chatbot returns a fallback response.

## Running the Project Locally

1. Clone or download the repository.
2. Open the project folder in a terminal.
3. Install the dependencies:

```bash
npm install
```

4. Start the Vite development server:

```bash
npm run dev
```

5. Open the local address displayed in the terminal.

## Build the Project

To create a production build, run:

```bash
npm run build
```

The completed production files will be generated inside the `dist` folder.

## Assignment Requirements

This project includes:

* A Vite React application
* More than five React components
* A controlled form input
* Form submission with `onSubmit`
* Input validation
* Error messages
* A message list stored in state
* User and simulated bot messages
* Conditional rendering
* Custom CSS
* Organized project files
* A working application without major console errors

## Future Improvements

Possible future improvements include:

* Connecting the interface to a real chatbot API
* Saving conversations with `localStorage`
* Supporting multiple conversations
* Adding message deletion
* Adding light and dark themes
* Expanding the response library
* Improving natural-language matching
* Adding Markdown and code-block formatting

## Author

Ethan Yates
