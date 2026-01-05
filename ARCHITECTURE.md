
# 🏗️ Arquitetura Eyes Open MZ

## 1. Frontend (Hospedado no GitHub Pages)
- **Framework:** React + Vite.
- **Estilização:** Tailwind CSS com Temas Dinâmicos.
- **Estado:** Context API / LocalStorage (Fallback).

## 2. Camada de Serviço (API Gateway)
Todas as chamadas para IA ou dados passam pelo `services/api.ts`. Isso permite que o app funcione em "Modo Demo" (LocalStorage) ou "Modo Pro" (Backend Real) apenas alterando uma flag.

## 3. Segurança de Dados
- **BYOK (Bring Your Own Key):** Suporte para desenvolvedores testarem via `index.html`.
- **Backend Proxy:** Recomendado para produção para proteger a `API_KEY`.

## 4. Fluxo de Autenticação
- Validação de prefixo moçambicano (+258).
- PIN de acesso de 4-6 dígitos.
- Persistência de conta salva para troca rápida de usuário.
