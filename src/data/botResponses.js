const botResponses = [
    {
        keywords: ["hello", "hi", "hey"],
        responses: [
            "Hello. What programming topic can I help you with?",
            "Hi. Ask me about React, JavaScript, HTML, CSS, Git, or debugging.",
            "Hello. What are you currently working on?"
        ]
    },
    {
        keywords: ["what is react", "react library", "explain react"],
        responses: [
            "React is a JavaScript library used to build interactive user interfaces from reusable components.",
            "React helps developers build interfaces by dividing the page into reusable components that update when application data changes."
        ]
    },
    {
        keywords: ["component", "components"],
        responses: [
            "A React component is a reusable piece of an interface. Components can receive data through props and return JSX that describes what should appear on the page.",
            "Components divide a React application into smaller, reusable interface sections that are easier to manage."
        ]
    },
    {
        keywords: ["jsx"],
        responses: [
            "JSX lets you describe interface elements using syntax that resembles HTML inside JavaScript.",
            "JSX is a syntax extension commonly used in React to describe the structure of an interface."
        ]
    },
    {
        keywords: ["usestate", "use state", "state hook"],
        responses: [
            "The useState hook allows a React component to store a value and update the interface when that value changes.",
            "useState returns the current state value and a function used to update that value."
        ]
    },
    {
        keywords: ["what is javascript", "explain javascript"],
        responses: [
            "JavaScript is a programming language used to add behavior, logic, and interactivity to websites and applications.",
            "JavaScript allows webpages to respond to user actions, update content, process data, and communicate with services."
        ]
    },
    {
        keywords: ["array", "arrays"],
        responses: [
            "A JavaScript array stores an ordered collection of values. Common array methods include map, filter, find, and forEach.",
            "Arrays let you group multiple related values into one variable and access them by position."
        ]
    },
    {
        keywords: ["function", "functions"],
        responses: [
            "A JavaScript function groups reusable instructions. It can receive inputs called parameters and return a result.",
            "Functions help organize repeated logic into reusable sections of code."
        ]
    },
    {
        keywords: ["variable", "variables", "const", "let"],
        responses: [
            "Variables store values in a program. Use const by default, and use let when the variable must later be reassigned.",
            "In modern JavaScript, const is used for values that will not be reassigned, while let is used for values that may change."
        ]
    },
    {
        keywords: ["what is html", "explain html"],
        responses: [
            "HTML defines the structure and meaning of content on a webpage.",
            "HTML uses elements to organize content such as headings, paragraphs, links, forms, and sections."
        ]
    },
    {
        keywords: ["semantic html", "semantic"],
        responses: [
            "Semantic HTML uses descriptive elements such as header, main, nav, section, article, and footer.",
            "Semantic elements describe the purpose of content, which improves accessibility and makes the structure easier to understand."
        ]
    },
    {
        keywords: ["what is css", "explain css"],
        responses: [
            "CSS controls the appearance and layout of a webpage, including colors, spacing, fonts, sizing, and positioning.",
            "CSS is used to style HTML elements and create responsive page layouts."
        ]
    },
    {
        keywords: ["flexbox", "flex box"],
        responses: [
            "Flexbox is a CSS layout system designed for arranging items in a row or column.",
            "Flexbox works well for one-dimensional layouts where items need to align, space, or resize along one main direction."
        ]
    },
    {
        keywords: ["grid", "css grid"],
        responses: [
            "CSS Grid is a layout system designed for arranging content across rows and columns.",
            "Grid is useful for two-dimensional layouts where both horizontal and vertical placement matter."
        ]
    },
    {
        keywords: ["responsive", "responsive design"],
        responses: [
            "Responsive design allows an interface to adapt to different screen sizes using flexible dimensions and media queries.",
            "A responsive layout adjusts its content and spacing so the application remains usable on phones, tablets, and desktops."
        ]
    },
    {
        keywords: ["what is git", "explain git"],
        responses: [
            "Git is a version-control system that tracks changes to project files and helps developers manage different versions of their work.",
            "Git records changes over time so developers can review history, work in branches, and restore earlier versions."
        ]
    },
    {
        keywords: ["branch", "branches", "git branch"],
        responses: [
            "A Git branch is an independent line of development. It lets you work on changes without immediately affecting the main branch.",
            "Branches allow developers to build and test features separately before merging them into another branch."
        ]
    },
    {
        keywords: ["commit", "commits"],
        responses: [
            "A commit is a saved snapshot of your project with a message describing the change.",
            "Git commits record a group of changes so the project history can be reviewed later."
        ]
    },
    {
        keywords: ["merge", "merging"],
        responses: [
            "Merging combines changes from one Git branch into another.",
            "A merge is commonly used to bring a completed feature branch back into the main branch."
        ]
    },
    {
        keywords: ["github"],
        responses: [
            "GitHub is an online platform used to store Git repositories and collaborate on software projects.",
            "GitHub adds online hosting and collaboration features around Git repositories."
        ]
    },
    {
        keywords: [
            "debug",
            "debugging",
            "error",
            "broken",
            "problem",
            "console",
            "not working"
        ],
        responses: [
            "Start by reading the complete error message and locating the referenced file and line number.",
            "Check the browser console, confirm your imports and exports, and inspect your most recent changes.",
            "Try reducing the problem to the smallest section of code that still produces the error.",
            "Verify spelling, capitalization, file paths, and whether each component returns valid JSX."
        ]
    },
    {
        keywords: ["study", "learn", "practice", "study tip"],
        responses: [
            "Practice one concept at a time, then use it in a small project without copying the solution.",
            "After completing a feature, explain how its data moves through the application.",
            "Short, repeated practice sessions are usually more effective than one long session.",
            "Review working code by changing one part and predicting what the result will be."
        ]
    },
    {
        keywords: ["project", "portfolio", "assignment"],
        responses: [
            "Break the project into structure, functionality, styling, and testing phases.",
            "A strong portfolio project should be functional, readable, visually consistent, and easy to explain.",
            "Complete the required features first, then add improvements that support the purpose of the application."
        ]
    },
    {
        keywords: ["bye", "goodbye", "thanks", "thank you"],
        responses: [
            "You are welcome. Good luck with your project.",
            "Glad I could help.",
            "You are welcome. Return whenever you have another programming question."
        ]
    }
];

export default botResponses;