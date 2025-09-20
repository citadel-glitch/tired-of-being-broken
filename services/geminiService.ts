// The user has requested to disable cloud runs to focus on local development.
// The original Gemini API integration is commented out below for future reference.
// The transcribeMedia function will now return a placeholder message instead of making an API call.

/*
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            // The result includes the data URL prefix (e.g., "data:video/mp4;base64,"), 
            // which we need to remove.
            resolve(result.split(',')[1]);
        };
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};

export const transcribeMedia = async (file: File): Promise<string> => {
    try {
        const imagePart = await fileToGenerativePart(file);
        const textPart = {
            text: "Transcribe the audio from this file. If it is a video, transcribe the spoken content."
        };

        // FIX: Per @google/genai guidelines, pass the model name directly to the generateContent method.
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, textPart] },
        });

        const text = response.text;
        if (text) {
            return text;
        } else {
            return "No transcription available or the file content was empty.";
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to transcribe media file.");
    }
};
*/

/**
 * AI Transcription has been temporarily disabled to allow for local-only development
 * without requiring a connection to cloud services or an API key.
 * This function now returns a placeholder message.
 * To re-enable, restore the original implementation above.
 */
export const transcribeMedia = async (file: File): Promise<string> => {
    console.log(`AI Transcription service is disabled for local development. File "${file.name}" was not sent to the cloud.`);
    // Using a timeout to simulate a network request for better UX consistency
    await new Promise(resolve => setTimeout(resolve, 500)); 
    return "AI transcription is currently disabled by request to allow for local development. You can manually enter notes here.";
};
