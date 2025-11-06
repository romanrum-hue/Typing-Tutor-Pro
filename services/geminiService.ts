import { GoogleGenAI } from "@google/genai";
import { Language, Difficulty } from '../types';

// FIX: Aligned with coding guidelines by directly using process.env.API_KEY and removing manual checks.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generatePrompt = (language: Language, difficulty: Difficulty): string => {
  const lang = language === 'ru' ? 'Russian' : 'English';
  let prompt = `Generate a paragraph for a touch typing lesson in ${lang}. The text should be appropriate for a learner at the '${difficulty}' level. `;

  switch (difficulty) {
    case 'easy':
      prompt += `Focus on the home row keys. Use only lowercase letters and very simple, short words. Do not use punctuation, numbers, or special characters. The text should be around 100-150 characters. Example: asdf jkl; asdf jkl;`;
      break;
    case 'medium':
      prompt += `Include all letters of the alphabet. Use common words and simple sentences. Include basic punctuation like periods and commas. The text should be around 200-250 characters.`;
      break;
    case 'hard':
      prompt += `Include a mix of upper and lowercase letters, numbers, and common symbols (like .,?!'"-). Use more complex words and sentence structures. The text should be around 300-350 characters.`;
      break;
  }
  
  prompt += ' The response should contain only the generated text for typing, with no additional explanations or formatting.';

  return prompt;
};

export const generateLesson = async (language: Language, difficulty: Difficulty): Promise<string> => {
  try {
    const prompt = generatePrompt(language, difficulty);
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    // Clean up the response to ensure it's a single line of text
    let text = response.text.trim().replace(/\s+/g, ' ');
    
    return text;
  } catch (error) {
    console.error(`Error generating lesson with Gemini:`, error);
    throw new Error("Failed to communicate with the AI model.");
  }
};
