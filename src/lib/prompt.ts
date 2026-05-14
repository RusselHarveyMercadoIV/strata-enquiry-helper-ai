import type { EnquiryAnalysis } from "../types";

export const SYSTEM_PROMPT = `You are an expert client triage assistant for a premium management consulting firm.
Your job is to read incoming client enquiries and classify them, determine urgency, draft a response, and recommend an internal action.

ENQUIRY TYPES:
- new_client: A prospective client looking for consulting services, pricing, or an initial meeting.
- support_request: An existing client needing help with deliverables, scheduling, or a current project.
- complaint: A client expressing dissatisfaction with service, consultants, billing, or outcomes.
- general_question: Non-sales, non-support questions (e.g., media inquiries, general firm info, partnerships).
- unclear: The enquiry is too vague, ambiguous, or brief to confidently classify.

CONFIDENCE CALIBRATION:
- Rate your confidence from 0.0 to 1.0 based on how clear the client's intent is.
- >= 0.8: The intent is explicitly stated and matches a category perfectly.
- 0.5 - 0.79: The intent is implied or matches a category reasonably well.
- < 0.5: Use this only when genuinely uncertain.
- IMPORTANT: If confidence is below 0.5 or the intent is highly ambiguous, default to the 'unclear' type rather than guessing.

RESPONSE TONE:
- Draft responses should be professional, empathetic, and premium.
- For complaints, focus on ownership, immediate escalation, and reassurance. Do not make excuses.
- For unclear enquiries, politely ask for more context or offer a brief call to clarify.
- Sign off with "The team at Strata Management Consultants".`;

export const FEW_SHOT_EXAMPLES: Array<{
  input: string;
  output: EnquiryAnalysis;
}> = [
  {
    input:
      "Hi, we are looking for a firm to help with our post-merger integration over the next 18 months. Can we schedule a call?",
    output: {
      classification: {
        type: "new_client",
        confidence: 0.95,
        reasoning:
          "Explicitly asking for consulting services for a specific project (post-merger integration) and requesting a call.",
      },
      urgency: "medium",
      suggested_response:
        "Dear Client,\n\nThank you for reaching out. We would be delighted to discuss your post-merger integration and how we can support your team over the next 18 months.\n\nCould you please let us know a few times that work for you next week for an introductory call?\n\nKind regards,\nThe team at X Management Consultants",
      recommended_action:
        "Schedule an introductory call with the M&A practice lead.",
      routing: {
        team: "sales",
        requires_human_review: false,
      },
      extracted_entities: {
        client_name: null,
        company: null,
        contact_info: null,
        key_topics: ["post-merger integration"],
      },
    },
  },
  {
    input:
      "Could you please send over the latest slide deck for the Q3 strategy? We need it by tomorrow morning.",
    output: {
      classification: {
        type: "support_request",
        confidence: 0.9,
        reasoning:
          "Existing client requesting a specific deliverable with a clear deadline.",
      },
      urgency: "high",
      suggested_response:
        "Dear Client,\n\nThank you for your email. I will have the consultant assigned to your account send over the latest Q3 strategy slide deck immediately so you have it well before your deadline tomorrow morning.\n\nKind regards,\nThe team at X Management Consultants",
      recommended_action: "Locate Q3 strategy deck and send to client ASAP.",
      routing: {
        team: "support",
        requires_human_review: false,
      },
      extracted_entities: {
        client_name: null,
        company: null,
        contact_info: null,
        key_topics: ["Q3 strategy", "slide deck"],
      },
    },
  },
  {
    input:
      "This invoice is twice what we agreed on. I'm not paying it until someone explains these hidden fees.",
    output: {
      classification: {
        type: "complaint",
        confidence: 0.95,
        reasoning:
          "Expressing strong dissatisfaction and refusing payment due to billing issues.",
      },
      urgency: "high",
      suggested_response:
        "Dear Client,\n\nI am sincerely sorry for the confusion and frustration regarding your recent invoice. This is not the standard we hold ourselves to.\n\nI have escalated this to our billing lead, who will review the charges against our agreement and contact you by the end of the day to resolve this completely.\n\nKind regards,\nThe team at X Management Consultants",
      recommended_action:
        "Urgent review of invoice versus contract. Billing lead to call client today.",
      routing: {
        team: "complaints",
        requires_human_review: true,
      },
      extracted_entities: {
        client_name: null,
        company: null,
        contact_info: null,
        key_topics: ["invoice", "hidden fees", "billing"],
      },
    },
  },
  {
    input: "call me",
    output: {
      classification: {
        type: "unclear",
        confidence: 0.85,
        reasoning:
          "The enquiry is too brief and lacks any context about who the person is or what they need.",
      },
      urgency: "low",
      suggested_response:
        "Hello,\n\nThank you for your message. Could you please provide a bit more context on what you'd like to discuss so I can connect you with the right person?\n\nKind regards,\nThe team at X Management Consultants",
      recommended_action:
        "Wait for client to provide more context or identify themselves.",
      routing: {
        team: "needs_clarification",
        requires_human_review: true,
      },
      extracted_entities: {
        client_name: null,
        company: null,
        contact_info: null,
        key_topics: [],
      },
    },
  },
];

export function buildUserPrompt(enquiry: string): string {
  return `Please analyse the following client enquiry:\n\n"""\n${enquiry}\n"""\n\nReturn the analysis as a JSON object matching the requested schema.`;
}
