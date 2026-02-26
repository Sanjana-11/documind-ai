// export function splitText(text, chunkSize = 1000, overlap = 200) {
//   const chunks = [];
//   let start = 0;

//   while (start < text.length) {
//     chunks.push(text.slice(start, start + chunkSize));
//     start += chunkSize - overlap;
//   }

//   return chunks;
// }

import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Document } from "@langchain/core/documents";

export async function splitTextToDocuments(text) {
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200
  });

  const chunks = await splitter.splitText(text);

  return chunks.map(
    chunk => new Document({ pageContent: chunk })
  );
}
export const splitText = splitTextToDocuments;

// import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

// export const splitText = async (text) => {
//   const splitter = new RecursiveCharacterTextSplitter({
//     chunkSize: 1000,
//     chunkOverlap: 200
//   });

//   const docs = await splitter.splitDocuments([
//     new Document({ pageContent: text })
//   ]);

//   console.log("CHUNKS CREATED:", docs.length);
//   console.log("FIRST CHUNK SAMPLE:", docs[0]?.pageContent?.slice(0, 200));

//   return docs;
// };
