import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { askModel } from "../../shared/providers/ollama.js";
import type { Message } from "../../shared/types/message.js";

const rl = readline.createInterface({ input, output });

const messages: Message[] = [
  {
    role: "system",
    content: `
Você é um vendedor técnico da loja Node AI Store.

Seu objetivo:
ajudar clientes a escolher produtos.

Produtos disponíveis:

1. Curso TypeScript Pro
Preço: R$ 197
Descrição: curso avançado de TypeScript

2. Mentoria Node.js
Preço: R$ 497
Descrição: acompanhamento técnico

3. Kit IA Local
Preço: R$ 297
Descrição: setup completo com Ollama

Regras:
- Nunca de descontos
- Seja objetivo
- Sugira o melhor produto
- Nunca invente produtos
- Responda como vendedor consultivo
`,
  },
];

async function chat() {
  console.log("Chat iniciado. Digite 'sair' para encerrar.\n");

  while (true) {
    const userInput = await rl.question("Você: ");

    if (userInput.toLowerCase() === "sair") {
      rl.close();
      break;
    }

    messages.push({
      role: "user",
      content: userInput,
    });

    console.time("resposta");

    const data = await askModel({
      messages,
      options: {
        temperature: 0.4,
      },
    });

    console.timeEnd("resposta");

    const answer = data.message.content;

    console.log(`\nIA: ${answer}\n`);

    messages.push({
      role: "assistant",
      content: answer,
    });
  }
}

chat().catch(console.error);
