
import { User, Post, ChatMessage } from '../types';

/**
 * API GATEWAY - EYES OPEN MZ
 * Este serviço centraliza todas as comunicações. 
 * Se houver um backend real, basta atualizar a BASE_URL.
 */

const BASE_URL = process.env.VITE_API_URL || null;

export const api = {
  // Autenticação
  auth: {
    login: async (phone: string, pin: string): Promise<User> => {
      if (BASE_URL) {
        const res = await fetch(`${BASE_URL}/auth/login`, {
          method: 'POST',
          body: JSON.stringify({ phone, pin })
        });
        return res.json();
      }
      // Fallback para lógica local já implementada no AuthView
      throw new Error("USE_LOCAL_LOGIC");
    },
    
    register: async (userData: any): Promise<User> => {
      if (BASE_URL) {
        const res = await fetch(`${BASE_URL}/auth/register`, {
          method: 'POST',
          body: JSON.stringify(userData)
        });
        return res.json();
      }
      throw new Error("USE_LOCAL_LOGIC");
    }
  },

  // Conteúdo
  posts: {
    getAll: async (): Promise<Post[]> => {
      if (BASE_URL) {
        const res = await fetch(`${BASE_URL}/posts`);
        return res.json();
      }
      return JSON.parse(localStorage.getItem('user_posts') || '[]');
    },
    
    create: async (post: Post): Promise<void> => {
      if (BASE_URL) {
        await fetch(`${BASE_URL}/posts`, {
          method: 'POST',
          body: JSON.stringify(post)
        });
        return;
      }
      const saved = JSON.parse(localStorage.getItem('user_posts') || '[]');
      localStorage.setItem('user_posts', JSON.stringify([post, ...saved]));
    }
  },

  // IA - PAY (Regra 4)
  pay: {
    sendMessage: async function* (message: string) {
      if (BASE_URL) {
        const response = await fetch(`${BASE_URL}/api/pay/message`, {
          method: 'POST',
          body: JSON.stringify({ message })
        });
        // Lógica de stream do backend
      }
      // Fallback para o serviço GeminiService direto (BYOK)
      throw new Error("USE_DIRECT_GEMINI");
    }
  }
};
