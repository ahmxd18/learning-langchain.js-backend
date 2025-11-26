import { z } from "zod"

export const AskResultSchema = z.object({
  summary: z.string().min(1).max(1000).describe("Summarized paragraph of answer to user's query."),
  confidence: z.number().min(0).max(1).describe("Confidence level of the response.")
})

export type AskResult = z.infer<typeof AskResultSchema>