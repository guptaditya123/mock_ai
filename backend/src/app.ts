import express from "express";
import type { Request, Response, Application } from "express";
import dotenv from "dotenv"
import mcqrouter from "./routes/generate.routes.js"

dotenv.config()

const app:Application = express()
app.use(express.json());
app.use("/api/mcq", mcqrouter)

const PORT:number=process.env.PORT ? parseInt(process.env.PORT) : 3000

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "OK" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
