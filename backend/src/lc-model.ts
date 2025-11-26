import { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import { loadEnv } from "./env"

export type Provider = "gemini"

export function createChatModel(): { provider: Provider, model: any } {

  loadEnv()
  const forced = (process.env.PROVIDER || "").toLowerCase()
  const hasOpenai = !!process.env.OPENAI_API_KEY
  const hasGemini = !!process.env.GOOGLE_API_KEY

  const base = { temperature: 0 as const }

  if (forced === "gemini" || (!forced && hasGemini)) {
    return {
      provider: "gemini",
      model: new ChatGoogleGenerativeAI({
        ...base,
        model: "gemini-2.0-flash-lite",
      })
    }
  }

  return {
    provider: "gemini",
    model: new ChatGoogleGenerativeAI({
      ...base,
      model: "gemini-2.0-flash-lite",
    })
  }


}