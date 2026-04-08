document.getElementById('send-btn').addEventListener('click', sendMessage);

function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();

    if (message !== "") {
        // User message-ah screen-la add panrathu
        appendMessage('user', message);
        inputField.value = "";

        // Bot response vara vaikurathu (Simulated response for now)
        setTimeout(() => {
            getBotResponse(message);
        }, 1000);
    }
}

function appendMessage(sender, text) {
    const chatWindow = document.getElementById('chat-window');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);

    // Auto scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getBotResponse(userText) {
    let botText = "";

    // Simple logic for testing (Real AI link panna API Key venum)
    if (userText.toLowerCase().includes("hello") || userText.toLowerCase().includes("hi")) {
        botText = "Hello! I am here to listen and support you. How are you feeling right now?";
    } else if (userText.toLowerCase().includes("sad") || userText.toLowerCase().includes("stressed")) {
        botText = "I'm sorry to hear that. It's okay to feel this way. Let's try a quick breathing exercise. Ready?";
    } else {
        botText = "I understand. Thank you for sharing that with me. Can you tell me more about it?";
    }

    appendMessage('bot', botText);
}
const API_KEY = "AIzaSyCl54EuTEpBtuVTLLbjYQLsJnjWOaVUTwc";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

document.getElementById('send-btn').addEventListener('click', sendMessage);

async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();

    if (message !== "") {
        appendMessage('user', message);
        inputField.value = "";

        const typingDiv = appendMessage('bot', "Thinking...");

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: message }] }]
                })
            });

            const data = await response.json();

            if (data.candidates && data.candidates[0].content.parts[0].text) {
                typingDiv.innerText = data.candidates[0].content.parts[0].text;
            } else {
                typingDiv.innerText = "Error: API response formatting issue.";
                console.log(data); // Intha error-ah console-la paarkalam
            }
        } catch (error) {
            typingDiv.innerText = "Connection failed. Check your API key and Internet.";
            console.error("Error details:", error);
        }
    }
}

function appendMessage(sender, text) {
    const chatWindow = document.getElementById('chat-window');
    const msgDiv = document.createElement('div');
    msgDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return msgDiv;
}