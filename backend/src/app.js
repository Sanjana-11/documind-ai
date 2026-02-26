import express from "express";
import uploadRouter from "./routes/upload.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/", uploadRouter);

export default app;
