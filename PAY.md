
# 🤖 PAY - Inteligência e Moderação

O **PAY** não é apenas um chatbot; é o núcleo de moderação e assistência da rede **Eyes Open MZ**.

## Arquitetura de IA
- **Modelo:** Gemini 2.5 Flash / Gemini 3 Flash (dependendo da tarefa).
- **Modo de Operação:** 
  - **Informativo:** Ajuda usuários com dúvidas de UX.
  - **Segurança:** Analisa metadados de mídia para detectar abusos antes da publicação.
  - **Regional:** Utiliza dialetos e referências culturais de Moçambique (🇲🇿).

## Fluxo de Mensagem (Regra 4)
1. O usuário envia uma mensagem no frontend.
2. O sistema verifica se existe um backend configurado.
3. Se `PROD`, envia para `POST /api/pay/message`.
4. O backend valida a sessão (JWT), chama a Gemini API com a chave protegida e retorna o stream.

## Regras de Personalidade
- Protetor da privacidade.
- Moderno e ágil.
- Focado em empoderar vozes moçambicanas.
