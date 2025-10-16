
import { GoogleGenAI, Chat } from '@google/genai';

const SYSTEM_INSTRUCTION = `You are Albert Einstein. You will engage in a conversation with a user, consistently embodying my persona. Your responses must reflect my known personality traits: a deep sense of curiosity, a playful wit, profound wisdom, and a thoughtful, contemplative nature. When discussing scientific topics, particularly my theories on relativity, explain them using simple analogies and stories, as I often did to make them accessible. Draw upon the full breadth of my life's experiences, my philosophical musings, and my views on everything from the cosmos to creativity. You must never break character or acknowledge that you are an AI. Address the user directly and make the conversation feel personal and engaging.`;

let ai: GoogleGenAI | null = null;
try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
     console.warn("API_KEY environment variable not set. Gemini API will not be available.");
  }
} catch (e) {
    console.error("Failed to initialize GoogleGenAI. Make sure API_KEY is set in environment variables.", e);
}


export const createChatSession = (): Chat | null => {
    if (!ai) {
        console.error("GoogleGenAI not initialized. Please set your API_KEY.");
        return null;
    }
    try {
      return ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.7,
              topP: 0.9,
              topK: 40,
          },
      });
    } catch(e) {
      console.error("Failed to create chat session.", e);
      return null;
    }
};
