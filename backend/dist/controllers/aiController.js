"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRecommendation = void 0;
const genai_1 = require("@google/genai");
const MenuItem_1 = __importDefault(require("../models/MenuItem"));
let aiInstance = null;
const getAI = () => {
    if (!aiInstance && process.env.GEMINI_API_KEY) {
        aiInstance = new genai_1.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
    return aiInstance;
};
const getRecommendation = async (req, res) => {
    try {
        const { craving } = req.body;
        if (!craving) {
            return res.status(400).json({ message: "Craving is required" });
        }
        const ai = getAI();
        const items = await MenuItem_1.default.find({ available: true }).select("_id name description category price emoji");
        if (!ai) {
            // FALLBACK MOCK LOGIC
            const lowerCraving = craving.toLowerCase();
            let bestItem = items[0];
            if (lowerCraving.includes("spicy")) {
                bestItem = items.find(i => i.name.toLowerCase().includes("ramen")) || items[0];
            }
            else if (lowerCraving.includes("sweet") || lowerCraving.includes("chocolate") || lowerCraving.includes("dessert")) {
                bestItem = items.find(i => i.category === "dessert") || items[0];
            }
            else if (lowerCraving.includes("coffee") || lowerCraving.includes("drink")) {
                bestItem = items.find(i => i.category === "beverages") || items[0];
            }
            else if (lowerCraving.includes("pizza") || lowerCraving.includes("italian")) {
                bestItem = items.find(i => i.category === "pizza" || i.category === "italian") || items[0];
            }
            else {
                bestItem = items[Math.floor(Math.random() * items.length)];
            }
            return res.json({
                item: bestItem,
                reason: "I noticed you didn't have a Gemini API key set up, so I used my built-in offline smarts to pick this out for you!"
            });
        }
        const prompt = `
You are a highly intelligent and friendly AI waiter at K's Cafe.
The user's current craving is: "${craving}"

Here is the current menu available at the cafe (in JSON format):
${JSON.stringify(items)}

Based on the user's craving, analyze the menu and pick the SINGLE BEST menu item to recommend.
Return your response ONLY as a raw JSON object with no markdown formatting, no backticks, and exactly two keys:
- "recommendedItemId": The exact string _id of the recommended menu item.
- "reason": A short, friendly, personalized message (1-2 sentences) explaining why this is the perfect choice for their craving.
`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            }
        });
        const responseText = response.text;
        if (!responseText) {
            throw new Error("No response from Gemini");
        }
        const parsed = JSON.parse(responseText);
        const recommendedItem = await MenuItem_1.default.findById(parsed.recommendedItemId);
        if (!recommendedItem) {
            throw new Error("Gemini returned an invalid ID");
        }
        res.json({
            item: recommendedItem,
            reason: parsed.reason
        });
    }
    catch (error) {
        console.error("AI Recommendation Error:", error);
        res.status(500).json({ message: "Failed to get recommendation from AI." });
    }
};
exports.getRecommendation = getRecommendation;
