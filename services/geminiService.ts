import { GoogleGenAI, Type } from "@google/genai";
import type { Mood, Theme, Language, Quote } from '../types';

let ai: GoogleGenAI | null = null;

/**
 * Lazily initializes and returns a singleton instance of the GoogleGenAI client.
 * As per guidelines, this function assumes `process.env.API_KEY` is available.
 * @returns {GoogleGenAI} The initialized GoogleGenAI client.
 */
const getAiClient = (): GoogleGenAI => {
  if (!ai) {
    // FIX: Use `process.env.API_KEY` as strictly required by the coding guidelines.
    // This resolves the error "Property 'env' does not exist on type 'ImportMeta'".
    // The guidelines state to assume the API key is pre-configured, valid, and accessible.
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }
  return ai;
};

const model = 'gemini-2.5-flash';

export const generateQuoteByMood = async (mood: Mood): Promise<Quote> => {
    const client = getAiClient();
    const prompt = `Generate a short, impactful quote for someone feeling ${mood.toLowerCase()}. Include the author if known. Format it as "Quote" - Author. If author is unknown, just provide the quote.`;
    const response = await client.models.generateContent({ model, contents: prompt });
    const [text, author] = response.text.split(' - ');
    return { text: text.replace(/"/g, ''), author: author || 'Unknown' };
};

export const generateThemedQuote = async (theme: Theme): Promise<Quote> => {
    const client = getAiClient();
    const prompt = `Generate a short, powerful quote about "${theme}". Include the author if known. Format it as "Quote" - Author. If author is unknown, just provide the quote.`;
    const response = await client.models.generateContent({ model, contents: prompt });
    const [text, author] = response.text.split(' - ');
    return { text: text.replace(/"/g, ''), author: author || 'Unknown' };
};

export const generateTranslatedQuote = async (language: Language): Promise<Quote> => {
    const client = getAiClient();
    const prompt = `Provide a famous proverb from ${language}. First, provide the proverb in its original ${language} script. Then, provide the English translation. Format it exactly like this: "Original Proverb" - English Translation`;
    const response = await client.models.generateContent({ model, contents: prompt });
    const [text, author] = response.text.split(' - ');
    return { text: text.replace(/"/g, ''), author: `Translation: ${author}` };
};

export const generateQuoteForGame = async (): Promise<Quote> => {
    const client = getAiClient();
    const prompt = "Give me a famous quote and its author.";
    
    const response = await client.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    quote: {
                        type: Type.STRING,
                        description: 'The famous quote.'
                    },
                    author: {
                        type: Type.STRING,
                        description: 'The author of the quote.'
                    }
                },
                propertyOrdering: ["quote", "author"]
            }
        }
    });

    const jsonResponse = JSON.parse(response.text);
    return { text: jsonResponse.quote, author: jsonResponse.author };
};
