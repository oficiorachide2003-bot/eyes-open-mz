
import { GoogleGenAI, Type, Chat, GenerateContentResponse } from "@google/genai";

/**
 * GEMINI SERVICE ENGINE - EYES OPEN MZ
 * Responsável por toda a lógica generativa.
 * Em produção (Regra 4), este serviço deve ser migrado para o Node.js.
 */

let chatInstance: Chat | null = null;

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY_MISSING: Por favor, configure a chave no menu lateral ou no arquivo .env");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeMediaContent = async (base64Data: string, mimeType: string) => {
  try {
    const ai = getAI();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: "Você é o moderador de mídia da Eyes Open MZ. Analise esta imagem/vídeo para Moçambique. Retorne JSON: {title, caption, safety_score, tags}." },
          { inlineData: { mimeType: mimeType, data: base64Data.split(',')[1] || base64Data } }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            caption: { type: Type.STRING },
            safety_score: { type: Type.NUMBER },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["title", "caption"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return null;
  }
};

export const startPayChat = () => {
  try {
    const ai = getAI();
    chatInstance = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `Você é o PAY (Professional Assistant Yield), o mentor de segurança e voz da Eyes Open MZ. 
        - Responda sempre focando em Moçambique 🇲🇿.
        - Ajude os usuários a serem observadores reais, não apenas usuários passivos.
        - Use emojis de tecnologia e cultura local.
        - Se o usuário perguntar sobre segurança, explique sobre a criptografia MZ-Shield.`
      }
    });
    return chatInstance;
  } catch (e) {
    console.error("Chat Init Error", e);
    return null;
  }
};

export const getPayResponseStream = async function* (message: string) {
  if (!chatInstance) {
    const initiated = startPayChat();
    if (!initiated) {
      yield "⚠️ Erro: Chave de API não configurada corretamente. Vá em 'Configurar IA' no menu.";
      return;
    }
  }
  
  try {
    const responseStream = await chatInstance!.sendMessageStream({ message: message });
    for await (const chunk of responseStream) {
      const c = chunk as GenerateContentResponse;
      yield c.text;
    }
  } catch (error: any) {
    console.error("Pay Chat Error:", error);
    if (error?.message?.includes("API_KEY_INVALID")) {
      yield "❌ Sua chave de API Gemini parece ser inválida. Verifique em ai.google.dev";
    } else {
      yield "😓 Ops! Tivemos um problema técnico. Tente novamente em instantes.";
    }
  }
};
