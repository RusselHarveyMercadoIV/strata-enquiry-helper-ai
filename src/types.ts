import { z } from 'zod';

// ── Zod schemas (runtime source of truth) ────────────────────────────

export const EnquiryTypeSchema = z.enum([
  'new_client',
  'support_request',
  'complaint',
  'general_question',
  'unclear',
]);

export const UrgencySchema = z.enum(['low', 'medium', 'high']);

export const TeamSchema = z.enum([
  'sales',
  'support',
  'complaints',
  'general',
  'needs_clarification',
]);

export const ClassificationSchema = z.object({
  type: EnquiryTypeSchema,
  confidence: z.number().min(0).max(1),
  reasoning: z.string().min(1, 'Reasoning must not be empty'),
});

export const RoutingSchema = z.object({
  team: TeamSchema,
  requires_human_review: z.boolean(),
});

export const ExtractedEntitiesSchema = z.object({
  client_name: z.string().nullable(),
  company: z.string().nullable(),
  contact_info: z.string().nullable(),
  key_topics: z.array(z.string()),
});

export const EnquiryAnalysisSchema = z.object({
  classification: ClassificationSchema,
  urgency: UrgencySchema,
  suggested_response: z.string().min(1, 'Suggested response must not be empty'),
  recommended_action: z.string().min(1, 'Recommended action must not be empty'),
  routing: RoutingSchema,
  extracted_entities: ExtractedEntitiesSchema,
});

// ── TypeScript types (derived from Zod) ──────────────────────────────

export type EnquiryType = z.infer<typeof EnquiryTypeSchema>;
export type Urgency = z.infer<typeof UrgencySchema>;
export type Team = z.infer<typeof TeamSchema>;
export type Classification = z.infer<typeof ClassificationSchema>;
export type Routing = z.infer<typeof RoutingSchema>;
export type ExtractedEntities = z.infer<typeof ExtractedEntitiesSchema>;
export type EnquiryAnalysis = z.infer<typeof EnquiryAnalysisSchema>;

// ── History entry (used by useHistory hook) ──────────────────────────

export interface HistoryEntry {
  id: string;
  timestamp: number;
  enquiry: string;
  result: EnquiryAnalysis;
}
