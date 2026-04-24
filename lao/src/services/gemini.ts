import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI: GoogleGenerativeAI | null = null;

function getAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please add it to your secrets.");
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
}

export async function extractMemory(text: string) {
  const genAI = getAI();
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  
  const prompt = `
    你是一个为代际交流平台设计的结构化记忆提取引擎。
    请从老人的口述文本中提取以下维度：
    1. 时间 (time)
    2. 地点 (location)
    3. 人物 (characters)
    4. 核心物件 (core_objects)
    5. 情感色彩 (emotion: 如：快乐、怀旧、悲伤、平静)

    口述文本: "${text}"

    请仅以 JSON 格式回复：
    {
      "time": "...",
      "location": "...",
      "characters": "...",
      "core_objects": "...",
      "emotion": "...",
      "summary": "一段适合讲给幼儿听的、基于此回忆的温馨小故事简报"
    }
  `;

  const result = await model.generateContent(prompt);
  const response = result.response;
  const rawText = response.text();
  const jsonMatch = rawText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Failed to extract JSON from AI response");
  return JSON.parse(jsonMatch[0]);
}

export async function analyzeSentiment(text: string) {
  const genAI = getAI();
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `分析这段老人口述文本的情感。识别是否存在孤独、焦虑或认知退化的迹象。
  返回一个 JSON 对象，包含情感得分 score (0-100，100为非常积极) 和观察建议 observation。
  文本: "${text}"`;
  
  const result = await model.generateContent(prompt);
  const response = result.response;
  const rawText = response.text();
  const jsonMatch = rawText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Failed to extract JSON from AI response");
  return JSON.parse(jsonMatch[0]);
}

export async function generatePuzzle(summary: string) {
  const genAI = getAI();
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `根据回忆生成解谜游戏 JSON。简报: "${summary}"。包含: missionTitle, intro, clues(id, text, hint), finalKey, reward。`;
  
  const result = await model.generateContent(prompt);
  const response = result.response;
  const rawText = response.text();
  const jsonMatch = rawText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Failed to extract JSON from AI response");
  return JSON.parse(jsonMatch[0]);
}
