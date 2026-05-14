import { GoogleGenAI } from "@google/genai";
import { type EnquiryAnalysis, EnquiryAnalysisSchema } from "../types";
import { SYSTEM_PROMPT, FEW_SHOT_EXAMPLES, buildUserPrompt } from "./prompt";

export class MissingApiKeyError extends Error {
  constructor() {
    super(
      "Missing Gemini API key. Please set VITE_GEMINI_API_KEY in .env.local",
    );
    this.name = "MissingApiKeyError";
  }
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(`Network or API error: ${message}`);
    this.name = "NetworkError";
  }
}

export class ValidationError extends Error {
  public rawOutput: unknown;

  constructor(message: string, rawOutput: unknown) {
    super(`Validation error: ${message}`);
    this.name = "ValidationError";
    this.rawOutput = rawOutput;
  }
}

export async function analyseEnquiry(
  enquiry: string,
): Promise<EnquiryAnalysis> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new MissingApiKeyError();
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    // Generate the few-shot examples block for system prompt
    const examplesText = FEW_SHOT_EXAMPLES.map(
      (ex) =>
        `Input:\n${ex.input}\n\nOutput:\n${JSON.stringify(ex.output, null, 2)}`,
    ).join("\n\n---\n\n");

    const customPrompt = typeof window !== 'undefined' ? localStorage.getItem('custom_system_prompt') : null;
    const activePrompt = customPrompt || SYSTEM_PROMPT;

    const fullSystemPrompt = `${activePrompt}\n\nHere are some examples:\n\n${examplesText}`;

    // Note: While Gemini supports structured outputs via schema, the simplest and most robust
    // way to guarantee JSON that works flawlessly with Zod is using responseMimeType
    // and passing the schema expectations in the prompt, or relying on Gemini 2.5's native schema feature.
    // The @google/genai SDK accepts `responseSchema` in `generationConfig`.

    // We will use the native JSON schema translation of our Zod schema
    const schema = {
      type: "OBJECT",
      properties: {
        classification: {
          type: "OBJECT",
          properties: {
            type: {
              type: "STRING",
              enum: [
                "new_client",
                "support_request",
                "complaint",
                "general_question",
                "unclear",
              ],
            },
            confidence: { type: "NUMBER" },
            reasoning: { type: "STRING" },
          },
          required: ["type", "confidence", "reasoning"],
        },
        urgency: { type: "STRING", enum: ["low", "medium", "high"] },
        suggested_response: { type: "STRING" },
        recommended_action: { type: "STRING" },
        routing: {
          type: "OBJECT",
          properties: {
            team: {
              type: "STRING",
              enum: [
                "sales",
                "support",
                "complaints",
                "general",
                "needs_clarification",
              ],
            },
            requires_human_review: { type: "BOOLEAN" },
          },
          required: ["team", "requires_human_review"],
        },
        extracted_entities: {
          type: "OBJECT",
          properties: {
            client_name: { type: "STRING", nullable: true },
            company: { type: "STRING", nullable: true },
            contact_info: { type: "STRING", nullable: true },
            key_topics: { type: "ARRAY", items: { type: "STRING" } },
          },
          required: ["client_name", "company", "contact_info", "key_topics"],
        },
      },
      required: [
        "classification",
        "urgency",
        "suggested_response",
        "recommended_action",
        "routing",
        "extracted_entities",
      ],
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: buildUserPrompt(enquiry),
      config: {
        systemInstruction: fullSystemPrompt,
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini");
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch (e: any) {
      throw new ValidationError(`Failed to parse JSON: ${e.message}`, text);
    }

    const validation = EnquiryAnalysisSchema.safeParse(parsed);
    if (!validation.success) {
      throw new ValidationError(
        `Schema validation failed: ${validation.error.message}`,
        parsed,
      );
    }

    return validation.data;
  } catch (err: any) {
    if (err instanceof MissingApiKeyError || err instanceof ValidationError) {
      throw err;
    }
    throw new NetworkError(err.message || "Unknown network error");
  }
}
