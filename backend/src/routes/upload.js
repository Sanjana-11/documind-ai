import express from "express";
import multer from "multer";
import { loadPDF } from "../services/pdfLoader.js";
import { splitText } from "../services/textSplitter.js";
import { createVectorStore } from "../services/vectorStore.js";
import { askQuestion } from "../services/qaService.js";
import { ensureDir } from "../utils/ensureDir.js";

const router = express.Router();

ensureDir("uploads");

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {  
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const text = await loadPDF(req.file.path);
    
    const chunks = await splitText(text);
    await createVectorStore(chunks);

    res.json({ message: "PDF processed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "PDF processing failed" });
  }
});

router.post("/ask", async (req, res) => {
  try {
    const {question} = req.body;    
    const answer = await askQuestion(question);
    res.json({ answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "QA failed" });
  }
});

export default router;
