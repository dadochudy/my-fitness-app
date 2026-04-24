const GEMINI_AI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_AI_API_KEY}`;

export async function parseFoodPrompt(prompt: string) {
  const systemInstruction = `
    You are a nutrition assistant. The user will describe food they ate. 
    Return a JSON object with the following fields: 
    foodName (string), calories (number), carbohydrates (number), protein (number), fat (number), quantity (number).
    Focus on accuracy. If the user doesn't specify quantity, assume 1 serving.
    ONLY return JSON, no markdown formatting.
  `;

  const response = await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      contents: [
        { parts: [{ text: `${systemInstruction}\n\nUser: ${prompt}` }] },
      ],
      // Use constrained output if your model version supports it,
      // or just parse the text.
    }),
  });

  const json = await response.json();
  if (!response.ok) return json;
  const text = json.candidates[0].content.parts[0].text;

  // Clean up potential markdown code blocks if the AI includes them
  const cleanedText = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleanedText);
}
