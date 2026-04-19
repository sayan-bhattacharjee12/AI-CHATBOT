async function fetchGemini(userInput) {
    try {
        const response = await fetch('http://localhost:3000/api/gemini', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userInput }), 
        });

        const data = await response.json();
        const chatLog = document.getElementById("chat-log");
        
        if (data.reply) {
            chatLog.innerHTML += `<p><b>Gemini:</b> ${data.reply}</p>`;
        } else {
            chatLog.innerHTML += `<p style="color:red"><b>Error:</b> ${data.error}</p>`;
        }

    } catch (error) {
        console.error("Frontend Error:", error);
    }
}

document.getElementById("chat-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const inputField = document.getElementById("txt-input");
    const userInput = inputField.value;
    
    if (userInput.trim() !== "") {
        document.getElementById("chat-log").innerHTML += `<p><b>You:</b> ${userInput}</p>`;
        fetchGemini(userInput);
        inputField.value = ""; 
    }
});