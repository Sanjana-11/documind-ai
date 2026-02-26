import { Ollama } from "@langchain/ollama";
import { getVectorStore } from "./vectorStore.js";

const llm = new Ollama({
  model: "tinyllama",   // or mistral
  temperature: 0,
});


export async function askQuestion(question) {
  // const vectorStore = getVectorStore();

  // if (!vectorStore) {
  //   throw new Error("Vector store not initialized");
  // }

  // // 🔍 Retrieve relevant chunks
  // const docs = await vectorStore.similaritySearch(question, 3);

  // // console.log("Retrieved Docs:", docs);

  // const validDocs = docs.filter(
  //   d => 
  //     console.log("Doc Content Type:", d, typeof d.pageContent),
  //     typeof d.pageContent === "string" && d.pageContent.length > 0
  // );

  // console.log("Filtered Docs:", validDocs);

  // if (validDocs.length === 0) {
  //   return "No relevant content found in the document.";
  // }

  // // 🧠 Build context
  // const context = validDocs
  //   .map(d => d.pageContent.trim())
  //   .join("\n\n---\n\n");
    const vectorStore = getVectorStore();

  if (!vectorStore) {
    throw new Error("Vector store not initialized");
  }

  const docs = await vectorStore.similaritySearch(question, 3);

  if (!docs.length) {
    return "No relevant content found in the document.";
  }
  
  const context = docs
    .map(d => d.pageContent)
    .join("\n\n")
    .slice(0, 700);


  // 📝 Prompt
  const prompt = `
Answer strictly using the context below.
If the answer is not present, say "Not found in document".

Context:
${context}

Question:
${question}

Answer:
`;

  // 🤖 Ask LLM
  const response = await llm.invoke(prompt);

  return response;
}







