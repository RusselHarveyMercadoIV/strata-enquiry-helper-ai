import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import {
  SYSTEM_PROMPT,
  FEW_SHOT_EXAMPLES,
  buildUserPrompt,
} from "./src/lib/prompt.ts";

async function test() {
  const envFile = fs.readFileSync(".env", "utf-8");
  const apiKey = envFile.split("VITE_GEMINI_API_KEY=")[1].split("\n")[0].trim();

  const ai = new GoogleGenAI({ apiKey });

  const examplesText = FEW_SHOT_EXAMPLES.map(
    (ex) =>
      `Input:\n${ex.input}\n\nOutput:\n${JSON.stringify(ex.output, null, 2)}`,
  ).join("\n\n---\n\n");

  const fullSystemPrompt = `${SYSTEM_PROMPT}\n\nHere are some examples:\n\n${examplesText}`;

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
    contents: buildUserPrompt(
      "This is outrageous, the consultant assigned to us is 3 weeks late on the deliverable and ignores my calls.",
    ),
    config: {
      systemInstruction: fullSystemPrompt,
      responseMimeType: "application/json",
      responseSchema: schema,
    },
  });

  console.log(
    "EnquiryAnalysis:",
    JSON.stringify(JSON.parse(response.text!), null, 2),
  );
}

test().catch(console.error);
