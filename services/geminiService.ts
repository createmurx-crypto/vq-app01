
import { GoogleGenAI } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getVQAnalysis = async (vqScore: number, previousScore?: number): Promise<string> => {
    const prompt = `
        You are an encouraging and insightful eco-conscious assistant named VQ-AI.
        A user has calculated their "Consumption Quotient" (VQ).
        Their current VQ score is ${vqScore} out of 100.
        ${previousScore ? `Their previous score was ${previousScore}.` : 'This is their first time calculating their score.'}

        Your response must be formatted as plain text, not Markdown.
        Provide a concise, friendly, and helpful analysis in three distinct paragraphs:
        
        1. Start by interpreting the current score of ${vqScore}. Explain what this score generally indicates about their consumption habits. Be positive and encouraging, regardless of the score.
        
        2. ${previousScore ? `Next, compare the current score to their previous score of ${previousScore}. Acknowledge their progress if the score increased, or offer gentle encouragement if it dropped. ` : ''}Provide one specific, actionable tip for improvement. The tip should be creative and easy to implement.
        
        3. Finally, end with a short, motivational sentence to inspire them to continue tracking their VQ and making mindful choices.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.7,
                topP: 0.95,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Gemini API call failed:", error);
        throw new Error("Failed to generate AI analysis.");
    }
};
