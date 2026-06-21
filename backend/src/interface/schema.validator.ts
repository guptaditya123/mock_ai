import {z} from "zod";

export const QuestionSchema = z.object({
    question: z.string()
                .min(1, { message: "Question is required" }),
    options: z.array(z.string()
    .min(1, { message: "Option cannot be empty" }))
    .min(2, { message: "At least two options are required" }),
    answer: z.string()
                .min(1, { message: "Answer is required" }),
});

export const QuestionPaperSchema = z.object({
  topic: z.string(),

  questionType: z.string(),

  title: z.string(),

  questions: z.array(
    QuestionSchema
  ),

  pdfPath: z.string(),

  status: z.enum([
    "completed",
    "failed",
  ]),
});

export type QuestionPaper =z.infer<typeof QuestionPaperSchema>;