import "dotenv/config";
import OpenAI from "openai";
import { readFile } from "node:fs/promises";
import path from "node:path";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY is missing");
}

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  timeout: 30000,
  maxRetries: 2
});

async function main(): Promise<void> {

  // 1. Define prompt file path
  const promptPath = path.resolve(
    process.cwd(),
    "src/prompts/membership-benefits.v1.0.0.md"
  );

  // 2. Read professional prompt template
  const promptTemplate = await readFile(
    promptPath,
    "utf-8"
  );

  // 3. Send request to LLM
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",

    instructions: promptTemplate,

    input: "Explain the benefits of digital membership renewal.",

    max_output_tokens: 300
  });

  // 4. Display response
  console.log("Prompt Version: 1.0.0");
  console.log("Response ID:", response.id);
  console.log("Model:", response.model);
  console.log("Output:", response.output_text);
  console.log("Token usage:", response.usage);
}

main().catch((error: unknown) => {
  console.error(
    "Model request failed:",
    error instanceof Error ? error.message : error
  );

  process.exitCode = 1;
});