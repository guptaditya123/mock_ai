import express ,{type Router} from "express"
import { generateMcqController } from "../controllers/generate.controller.js";


const mcqrouter: Router = express.Router();

mcqrouter.post("/generate", generateMcqController )

export default mcqrouter