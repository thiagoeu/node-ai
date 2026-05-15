# Node AI Lab

Laboratório de estudos para aprender engenharia de aplicações com LLMs usando TypeScript, Node.js e Ollama.

O objetivo deste projeto é estudar os fundamentos de forma progressiva, entendendo como agentes funcionam por baixo dos panos antes de usar abstrações como LangChain.

---

## Objetivo

Aprender na prática:

- inferência local
- controle de contexto
- memória conversacional
- engenharia de prompts
- agentes orientados por contexto
- integração com modelos locais
- arquitetura para aplicações com LLM

---

## Stack

- TypeScript
- Node.js
- Ollama
- Docker

---

## Estrutura

```txt
src/
├── ai-lab/
│   ├── terminal-chat/
│   ├── context-control/
│   └── sales-agent/
│
└── shared/
    ├── providers/
    └── types/
```

### ai-lab

Contém os exercícios e experimentos progressivos.

### shared

Infraestrutura reutilizável:

- comunicação com modelos
- tipagens
- providers
- contratos

---

## Exercícios

### Terminal Chat

Primeiro chat interativo no terminal.

Conceitos estudados:

- comunicação com LLM
- histórico de mensagens
- loop conversacional
- parsing de resposta

---

### Context Control

Controle da memória conversacional.

Conceitos estudados:

- janela de contexto
- descarte de histórico
- tradeoff entre memória e performance

---

### Sales Agent

Agente contextual orientado a vendas.

Conceitos estudados:

- system prompt
- persona
- catálogo injetado via contexto
- restrições comportamentais

---

## Requisitos

Ter o Ollama instalado.

Baixar um modelo local:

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

Subir container (opcional):

```bash
docker compose up -d
```

---

## Executando

### Terminal Chat

```bash
npm run dev:terminal-chat
```

---

## Conceitos estudados até agora

### Inferência local

- chamadas HTTP
- payloads para modelos
- latência

### Sampling

Parâmetros explorados:

- temperature
- top_p
- num_predict

### Context Window

Entendimento de:

- limite de contexto
- perda de memória
- estratégias de retenção

---

## Próximos tópicos

- [ ] memória persistente
- [ ] tool calling
- [ ] streaming
- [ ] RAG
- [ ] múltiplos agentes
- [ ] LangChain
