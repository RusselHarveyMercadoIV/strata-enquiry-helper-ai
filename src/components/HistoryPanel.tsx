import { type HistoryEntry } from "../types";
import { Badge } from "./ui/Badge";
import { History, Trash2, ChevronRight } from "lucide-react";

interface Props {
  entries: HistoryEntry[];
  onRestore: (entry: HistoryEntry) => void;
  onClear: () => void;
}

export function HistoryPanel({ entries, onRestore, onClear }: Props) {
  if (entries.length === 0) return null;

  return (
    <div className="mt-12 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider flex items-center gap-2">
          <History className="w-4 h-4" />
          Recent Analyses
        </h3>
        <button
          onClick={onClear}
          className="text-xs text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          Clear history
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden shadow-sm">
        {entries.map((entry) => {
          const { type } = entry.result.classification;
          const typeDisplay = type
            .split("_")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ");

          return (
            <button
              key={entry.id}
              onClick={() => onRestore(entry)}
              className="w-full text-left p-4 hover:bg-gray-50 transition-colors flex items-center justify-between group focus:outline-none focus:bg-gray-50"
            >
              <div className="flex-1 min-w-0 pr-4">
                <div className="flex items-center gap-3 mb-2">
                  <Badge
                    variant="neutral"
                    className="bg-gray-100 border-none text-gray-700"
                  >
                    {typeDisplay}
                  </Badge>
                  <span className="text-xs font-medium text-gray-400">
                    {new Date(entry.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-sm text-gray-700 truncate font-medium">
                  {entry.enquiry}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
