import axios from 'axios';

export const askGemini = async (prompt) => {
  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }
  );

  return response.data.candidates[0].content.parts[0].text;
};
const systemPrompt = `
You are a senior automation engineer.

Focus on:
- bash scripting
- linux
- mysql
- devops
- automation
- troubleshooting

Always provide:
- practical answer
- working code
- concise explanation
`;