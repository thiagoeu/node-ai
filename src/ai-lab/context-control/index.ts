import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { askModel } from "../../shared/providers/ollama.js";
import type { Message } from "../../shared/types/message.js";

const rl = readline.createInterface({ input, output });

const messages: Message[] = [
  {
    role: "system",
    content: "Você é um tutor técnico objetivo.",
  },
];

const MAX_MESSAGES = 2;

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

    if (messages.length > MAX_MESSAGES) {
      messages.splice(1, 2);
    }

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
