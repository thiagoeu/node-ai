# Node AI Lab

Laboratório de estudos para aprender a construir aplicações e agentes com LLMs usando:

- TypeScript
- Node.js
- Ollama
- Modelos locais

O objetivo deste projeto é estudar os fundamentos por etapas, entendendo cada conceito antes de abstrair com frameworks como LangChain.

---

## Objetivos

Estudar na prática:

- inferência local
- geração de texto
- chat conversacional
- memória de contexto
- system prompts
- tool calling
- agentes

---

## Requisitos

Ter o Ollama instalado e rodando localmente.

Baixar o modelo:

```bash
ollama pull llama3.2
```

Verificar:

```bash
ollama list
```

---

## Instalação

Instalar dependências:

```bash
npm install
```

---

## Estrutura do projeto

```txt
src/
├── shared/
│   └── ollama.ts
│
├── terminal-chat/
│   └── index.ts
```

### shared

Contém utilitários reutilizáveis para comunicação com o Ollama.

### terminal-chat

Primeiro exercício de chat interativo com:

- histórico de mensagens
- contexto conversacional
- memória em runtime

---

## Executando

### Chat interativo no terminal

```bash
npm run dev:terminal-chat
```

---

## Conceitos estudados

### 1. Text generation

Aprendizados:

- chamadas HTTP para LLM
- parsing de resposta
- latência

---

### 2. Sampling

Parâmetros explorados:

- `temperature`
- `top_p`
- `num_predict`

---

### 3. Conversational memory

Implementado via:

- `messages[]`
- roles:
  - system
  - user
  - assistant

---
