import type { EnquiryAnalysis } from "../types";
import { Badge } from "./ui/Badge";

interface Props {
  analysis: EnquiryAnalysis;
}

export function ClassificationCards({ analysis }: Props) {
  const { classification, urgency, routing } = analysis;

  const confidenceVariant =
    classification.confidence >= 0.8
      ? "green"
      : classification.confidence >= 0.5
        ? "amber"
        : "red";
  const confidencePct = Math.round(classification.confidence * 100);

  const urgencyVariant =
    urgency === "low" ? "green" : urgency === "medium" ? "amber" : "red";

  const typeDisplay = classification.type
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const routingDisplay = routing.team
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const urgencyDisplay = urgency.charAt(0).toUpperCase() + urgency.slice(1);

  if (classification.type === "unclear") {
    return (
      <div className="bg-amber-50 rounded-xl border border-amber-200 p-6 flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-amber-900 mb-1">
          Needs clarification
        </h3>
        <p className="text-amber-800 max-w-lg mb-4">
          This enquiry is too vague to confidently route. We recommend replying
          to ask for more details.
        </p>
      </div>
    );
  }

  const cardClass = "bg-[#FAF9F6] rounded-xl p-5 border border-[#F2EFE5]";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      <div className={cardClass}>
        <div className="text-sm text-gray-600 mb-3">Type</div>
        <Badge
          variant="neutral"
          className="bg-rose-50 text-rose-800 font-medium text-sm px-3 py-1 border-none"
        >
          {typeDisplay}
        </Badge>
      </div>
      <div className={cardClass}>
        <div className="text-sm text-gray-600 mb-1">Confidence</div>
        <div className={`text-3xl font-bold ${
          confidenceVariant === 'green' ? 'text-emerald-600' :
          confidenceVariant === 'amber' ? 'text-amber-600' :
          'text-rose-600'
        }`}>
          {confidencePct}%
        </div>
      </div>
      <div className={cardClass}>
        <div className="text-sm text-gray-600 mb-3">Urgency</div>
        <Badge
          variant={urgencyVariant}
          className="font-medium text-sm px-3 py-1 border-none"
        >
          {urgencyDisplay}
        </Badge>
      </div>
      <div className={cardClass}>
        <div className="text-sm text-gray-600 mb-1">Route to</div>
        <div className="text-xl font-bold text-gray-900">{routingDisplay}</div>
      </div>
    </div>
  );
}
