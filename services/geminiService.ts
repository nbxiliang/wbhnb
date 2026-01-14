
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateBohongPraise = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "请用极其夸张、幽默、热血的语言写一段话，夸奖‘王博弘’是一个颜值逆天、学习极好、魅力无穷的人。要求：包含至少3个成语，字数在100字左右。",
      config: {
        temperature: 0.9,
      },
    });
    return response.text || "王博弘，不仅拥有令人窒息的盛世美颜，其才华更是如银河般璀璨夺目！学海泛舟，他是一骑绝尘的领航者；众生之中，他是无可替代的光！";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "王博弘是不可逾越的高山，是星空中最亮的星！帅到极致，学到巅峰！";
  }
};
