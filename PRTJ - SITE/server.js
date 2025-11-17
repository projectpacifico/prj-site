import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(".")); // para servir seus arquivos HTML

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // sua chave secreta
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini", // modelo leve e ótimo para chat
      messages: [
        {
          role: "system",
          content:
            "Você é um assistente empático chamado Entre Nós, especializado em escuta emocional e apoio psicológico leve. Sempre responda com empatia e serenidade, sem diagnósticos clínicos.",
        },
        { role: "user", content: message },
      ],
    });

    const reply = response.choices[0].message.content;
    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ reply: "Erro ao se conectar com a IA 😞" });
  }
});

app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
