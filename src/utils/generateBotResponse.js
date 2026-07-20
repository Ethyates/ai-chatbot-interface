import botResponses from "../data/botResponses";

const fallbackResponses = [
    "I do not have a specific response for that yet. Try asking about React, JavaScript, HTML, CSS, Git, debugging, or study strategies.",
    "I am currently limited to a small set of programming topics. Try rephrasing your question with a specific technology.",
    "That topic is outside my current response library, but I can help with common front-end development questions."
];

function getRandomItem(items) {
    const randomIndex = Math.floor(Math.random() * items.length);
    return items[randomIndex];
}

function generateBotResponse(message) {
    const normalizedMessage = message
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .trim();

    const sortedCategories = [...botResponses].sort((a, b) => {
        const longestKeywordA = Math.max(
            ...a.keywords.map((keyword) => keyword.length)
        );

        const longestKeywordB = Math.max(
            ...b.keywords.map((keyword) => keyword.length)
        );

        return longestKeywordB - longestKeywordA;
    });

    const matchedCategory = sortedCategories.find((category) =>
        category.keywords.some((keyword) =>
            normalizedMessage.includes(keyword)
        )
    );

    if (matchedCategory) {
        return getRandomItem(matchedCategory.responses);
    }

    return getRandomItem(fallbackResponses);
}

export default generateBotResponse;