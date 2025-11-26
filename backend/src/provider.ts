// type Provider = "gemini"

// type HelloOutput = {
//   ok: true,
//   provider: Provider,
//   model: string,
//   message: string
// }

// type GeminiGenerateContent = {
//   candidates?: Array< { content?: { parts?: Array<{ text?: string }> }} >
// }

// export async function helloGemini(): Promise<HelloOutput> {
//   const apiKey = process.env.GOOGLE_API_KEY
//   if(!apiKey) throw new Error("Google API Key is not present")
  
//   const model = "gemini-2.0-flash-lite"
//   const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

//   const response = await fetch(url, {
//     method:"POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       contents: [{
//         parts: [{
//           text: "Who was the first Prime Minister of India?"
//         }]
//       }]
//     })
//   })
//   if(!response.ok) throw new Error(`Gemini ${response.status}: ${await response.text()}`)

//   const json = (await response.json()) as GeminiGenerateContent
//   const text = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "Hello as default"

//   return {
//     ok: true,
//     provider: "gemini",
//     model: model,
//     message: String(text).trim()
//   }
// }