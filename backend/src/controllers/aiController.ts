import { Request, Response } from "express";
import Groq from "groq-sdk";
import MenuItem from "../models/MenuItem";

let groqInstance: Groq | null = null;
const getAI = () => {
  if (!groqInstance && process.env.GROQ_API_KEY) {
    groqInstance = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return groqInstance;
};

export const getRecommendation = async (req: Request, res: Response) => {
  try {
    const { craving } = req.body;
    
    if (!craving) {
      return res.status(400).json({ message: "Craving is required" });
    }

    const ai = getAI();
    const items = await MenuItem.find({ available: true }).select("_id name description category price emoji");

    if (!ai) {
      // FALLBACK MOCK LOGIC
      const lowerCraving = craving.toLowerCase();
      let matchedItems = items;
      let category = "anything";
      
      if (lowerCraving.includes("spicy")) {
        matchedItems = items.filter(i => i.name.toLowerCase().includes("ramen") || i.name.toLowerCase().includes("spicy"));
        category = "spicy dish";
      } else if (lowerCraving.includes("sweet") || lowerCraving.includes("chocolate") || lowerCraving.includes("dessert")) {
        matchedItems = items.filter(i => i.category === "dessert");
        category = "sweet treat";
      } else if (lowerCraving.includes("coffee") || lowerCraving.includes("drink")) {
        matchedItems = items.filter(i => i.category === "beverages");
        category = "refreshing drink";
      } else if (lowerCraving.includes("pizza") || lowerCraving.includes("italian")) {
        matchedItems = items.filter(i => i.category === "pizza" || i.category === "italian");
        category = "delicious pizza";
      }

      if (matchedItems.length === 0) matchedItems = items;
      const bestItem = matchedItems[Math.floor(Math.random() * matchedItems.length)];

      const offlineReasons = [
        `Since you are craving a ${category}, I highly recommend our ${bestItem.name}! (Offline Mode)`,
        `Our ${bestItem.name} is perfect for your ${category} craving! (Offline Mode)`,
        `I don't have my AI brain connected yet, but our ${bestItem.name} is always a great choice! (Offline Mode)`
      ];

      return res.json({
        item: bestItem,
        reason: offlineReasons[Math.floor(Math.random() * offlineReasons.length)]
      });
    }
    
    const prompt = `
You are a highly intelligent and friendly AI waiter at K's Cafe.
The user's current craving is: "${craving}"

Here is the current menu available at the cafe (in JSON format):
${JSON.stringify(items)}

INSTRUCTIONS:
1. Find ALL menu items that loosely match the user's craving.
2. From those matches, pick ONE item COMPLETELY AT RANDOM. Do not always pick the first match.
3. If nothing matches, pick a completely random item from the entire menu to surprise them.
4. Return your response ONLY as a raw JSON object with exactly two keys:
- "recommendedItemId": The exact string _id of the recommended menu item.
- "reason": A short, friendly, personalized message (1-2 sentences) explaining why this is the perfect choice for their craving.

Current Time (to ensure randomness): ${new Date().toISOString()}
`;

    const response = await ai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.1-8b-instant",
      temperature: 1.2, // Increased for more creativity and randomness
      response_format: { type: "json_object" }
    });

    const responseText = response.choices[0]?.message?.content;
    if (!responseText) {
      throw new Error("No response from Groq");
    }

    const parsed = JSON.parse(responseText);
    
    const recommendedItem = await MenuItem.findById(parsed.recommendedItemId);
    
    if (!recommendedItem) {
      throw new Error("Groq returned an invalid ID");
    }

    res.json({
      item: recommendedItem,
      reason: parsed.reason
    });

  } catch (error) {
    console.error("AI Recommendation Error:", error);
    res.status(500).json({ message: "Failed to get recommendation from AI." });
  }
};
