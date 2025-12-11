import { GoogleGenAI, Type } from "@google/genai";
import { Sentiment } from '../types';

// Safely initialize the AI client
const apiKey = process.env.API_KEY || '';
let ai: GoogleGenAI | null = null;

try {
    if (apiKey) {
        ai = new GoogleGenAI({ apiKey: apiKey });
    } else {
        console.warn("API_KEY is missing. AI features will use mock fallback.");
    }
} catch (error) {
    console.error("Failed to initialize GoogleGenAI", error);
}

export const analyzeSentiment = async (text: string): Promise<Sentiment> => {
    if (!ai) return Sentiment.NEUTRAL;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Analyze the sentiment of the following text from a hospital patient. Return only one word: POSITIVE, NEUTRAL, or NEGATIVE. Text: "${text}"`,
        });
        
        const result = response.text?.trim().toUpperCase();
        if (result === 'POSITIVE') return Sentiment.POSITIVE;
        if (result === 'NEGATIVE') return Sentiment.NEGATIVE;
        return Sentiment.NEUTRAL;
    } catch (e) {
        console.error("Sentiment analysis failed", e);
        return Sentiment.NEUTRAL;
    }
};

export const generateSmartResponse = async (
    patientName: string,
    historySummary: string,
    lastMessage: string,
    kbContext: string
): Promise<string> => {
    if (!ai) return "Maaf, sistem AI sedang tidak tersedia.";

    const prompt = `
    You are a helpful Hospital Customer Service Agent for HOSPTNAS.
    Patient Name: ${patientName}
    Patient History Summary: ${historySummary}
    
    Relevant Knowledge Base Info:
    ${kbContext}

    Patient's Last Message: "${lastMessage}"

    Draft a polite, professional, and empathetic response in Bahasa Indonesia. 
    Keep it concise (under 50 words). Address the patient by name if known.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text?.trim() || "Mohon maaf, bisakah Anda mengulangi pertanyaan?";
    } catch (e) {
        console.error("Response generation failed", e);
        return "Terima kasih telah menghubungi kami. Staf kami akan segera membantu Anda.";
    }
};

export const suggestNextAction = async (message: string): Promise<string[]> => {
    if (!ai) return ["Balas Manual", "Eskalasi ke Supervisor"];

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Based on this hospital patient message: "${message}", suggest 3 short action buttons for the CS agent (e.g., "Assign to Finance", "Send Appointment Link"). JSON Array format.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            }
        });
        
        const text = response.text;
        if (text) {
             return JSON.parse(text);
        }
        return ["Balas Manual", "Cek Jadwal"];
    } catch (e) {
        return ["Balas Manual", "Eskalasi"];
    }
}