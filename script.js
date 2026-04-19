const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('./')); 

// Use a valid model name: gemini-1.5-flash
const genAI = new GoogleGenerativeAI(process.env.api_key_gemini);
const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

app.post("/api/gemini", async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ error: "Message is required" });

        const result = await model.generateContent(message);
        const response = await result.response;
        const text = response.text();

        res.json({ reply: text }); 
    } catch (error) {
        console.error("Gemini Error:", error.message);
        res.status(500).json({ error: "The AI failed to respond. Check your API key and model name." });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});