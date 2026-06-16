import type{ Request, Response } from "express";
import { generateMcqs } from "../services/mcq.service.js";
import { generatePdf } from "../services/pdf.service.js";

export const generateMcqController = async (
  req: Request,
  res: Response
) => {
  try {
    const { topic, questionType } = req.body;

    if (!topic || !questionType) {
      return res.status(400).json({
        success: false,
        message: "topic and questionType are required",
      });
    }
    console.log(topic, questionType)

    const result = await generateMcqs({
      topic,
      questionType,
    });

    const cleaned = result
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

const parsed = JSON.parse(cleaned); 
const pdfPath = await generatePdf(parsed);

    return res.status(200).json({
      success: true,
      data: parsed,
        pdfPath: pdfPath,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate MCQs",
    });
  }
};