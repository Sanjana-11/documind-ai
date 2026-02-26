// import { HNSWLib } from "@langchain/community/vectorstores/hnswlib";
// import { OllamaEmbeddings } from "@langchain/community/embeddings/ollama";

// export const embeddings = new OllamaEmbeddings({
//   model: "nomic-embed-text",
//   baseUrl: "http://localhost:11434"
// });

// let vectorStore;

// export const createVectorStore = async (docs) => {
//   vectorStore = await HNSWLib.fromDocuments(docs, embeddings);  
// };

// export const getVectorStore = () => {
//   if (!vectorStore) {
//     throw new Error("Vector store not initialized. Upload a PDF first.");
//   }
//   return vectorStore;
// };

import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { OllamaEmbeddings } from "@langchain/ollama";

const embeddings = new OllamaEmbeddings({
  model: "nomic-embed-text",
  baseUrl: "http://127.0.0.1:11434",
});

let vectorStore;
export async function createVectorStore(docs) {
  vectorStore = await MemoryVectorStore.fromDocuments(
    docs,
    embeddings
  );

  return vectorStore;
}
// export async function createVectorStore(documents) {
//   // 🔥 CRITICAL FIX: extract plain text
//   const texts = documents
//     .map(d => d.pageContent)
//     .filter(t => typeof t === "string" && t.length > 0);

//   if (texts.length === 0) {
//     throw new Error("No valid text chunks for embeddings");
//   }

//   vectorStore = await HNSWLib.fromTexts(
//     texts,
//     {},
//     embeddings
//   );
// }


export function getVectorStore() {
  return vectorStore;
}
