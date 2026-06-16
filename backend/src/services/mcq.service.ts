import axios from "axios";

interface GenerateMcqParams {
  topic: string;
  questionType: string;
}

export const generateMcqs = async ({
  topic,
  questionType,
}: GenerateMcqParams) => {
  const prompt = `
Generate 10 ${questionType} questions on topic "${topic}".
answer in the following format:

Return ONLY valid JSON in this format:

{
  "title": "",
  "questions": [
    {
      "question": "",
      
      "answer": ""
    }
  ]
}
`;

  console.log("key", process.env.GROK_KEY);
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROK_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data.choices[0].message.content;
  } catch (error: any) {
    console.log("STATUS:", error.response?.status);
    console.log("DATA:", error.response?.data);

    throw error;
  }
};
