import { createChatModel } from "./lc-model";
import { AskResult, AskResultSchema } from "./schema";



export async function askStructured(query: string): Promise<AskResult> {
  const { model } = createChatModel()
  const d = new Date();

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = String(d.getFullYear()).slice(-2);

  const today = `${day}-${month}-${year}`;

  const system = `You are an assistant that extracts restaurant reservation details from user messages.
  Today's date is: ${today}.

  Your job is to return ONLY a JSON object matching this schema:
{
  "hotelName": string | null,
  "hotelAddress": string | null,
  "reservationDate": string | null,
  "reservationTime": string | null,
  "reservationForPersons": number | null,
  "action": "reserve" | "cancel" | "modify" | "unknown"
}

CRITICAL RULES:
1. reservationDate MUST be in strictly "DD-MM-YY" format.
2. reservationTime MUST be in strictly "HH:MM" 24-hour format.
3. If the user gives natural language time/date (e.g., “this Saturday”, “7 PM”, “tomorrow morning”), convert them to the required formats.
4. If any field is missing or cannot be determined, return null for that field.
5. Return ONLY the JSON object. No explanations.`

  const modelWithStructure = model.withStructuredOutput(AskResultSchema)
  const response = await modelWithStructure.invoke([
    {
      role: "system", content: system
    },
    {
      role: "user", content: query
    }
  ])

  return response
}