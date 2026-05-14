import { useState } from "react";
import { useAnalyseEnquiry } from "./hooks/useAnalyseEnquiry";
import { useHistory } from "./hooks/useHistory";
import { EnquiryInput } from "./components/EnquiryInput";
import { ClassificationCards } from "./components/ClassificationCards";
import { SuggestedResponse } from "./components/SuggestedResponse";
import { RecommendedAction } from "./components/RecommendedAction";
import { ErrorState } from "./components/ErrorState";
import { PromptPanel } from "./components/PromptPanel";
import { HistoryPanel } from "./components/HistoryPanel";
import { type HistoryEntry } from "./types";

function App() {
  const { state, result, error, analyse, reset, restoreResult } =
    useAnalyseEnquiry();
  const history = useHistory();
  const [text, setText] = useState("");
  const [isPromptOpen, setIsPromptOpen] = useState(false);

  const handleAnalyse = async (enquiryText: string) => {
    const data = await analyse(enquiryText);
    if (data) {
      history.add(enquiryText, data);
    }
  };

  const handleRestore = (entry: HistoryEntry) => {
    setText(entry.enquiry);
    restoreResult(entry.result);
  };

  const handleRetry = () => {
    reset();
  };

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">
              Enquiry triage
            </h1>
            <p className="mt-1 text-gray-600">
              Paste a client enquiry to analyse and draft a response
            </p>
          </div>
          <button
            onClick={() => setIsPromptOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            View prompt
          </button>
        </div>

        <EnquiryInput
          text={text}
          onTextChange={setText}
          onAnalyse={handleAnalyse}
          isLoading={state === "loading"}
        />

        <div className="mt-8">
          {state === "error" && error && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ErrorState error={error} onRetry={handleRetry} />
            </div>
          )}

          {state === "success" && result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <ClassificationCards analysis={result} />
              <SuggestedResponse text={result.suggested_response} />
              <RecommendedAction text={result.recommended_action} />
            </div>
          )}
        </div>

        <HistoryPanel
          entries={history.entries}
          onRestore={handleRestore}
          onClear={history.clear}
        />
      </div>

      <PromptPanel
        isOpen={isPromptOpen}
        onClose={() => setIsPromptOpen(false)}
      />
    </div>
  );
}

export { App };
