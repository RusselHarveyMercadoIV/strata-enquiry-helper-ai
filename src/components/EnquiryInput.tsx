import { Button } from './ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SAMPLES } from '../lib/samples';

interface EnquiryInputProps {
  onAnalyse: (enquiry: string) => void;
  isLoading: boolean;
  text: string;
  onTextChange: (text: string) => void;
}

export function EnquiryInput({ onAnalyse, isLoading, text, onTextChange }: EnquiryInputProps) {
  
  // Show first 3 samples as floating cards
  const displaySamples = SAMPLES.slice(0, 3);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-2">
        {displaySamples.map((sample, idx) => (
          <button
            key={idx}
            onClick={() => onTextChange(sample.text)}
            className="text-left bg-white border border-[#EBE8DE] hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm transition-all rounded-xl p-3 flex flex-col gap-1.5 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <div className="flex items-center gap-1.5 text-blue-700 font-medium text-xs uppercase tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              {sample.label}
            </div>
            <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
              "{sample.text}"
            </p>
          </button>
        ))}
      </div>

      <div className="bg-[#FAF9F6] rounded-xl border border-[#EBE8DE] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#EBE8DE]">
          <span className="text-sm font-medium text-gray-700">Client enquiry</span>
        </div>
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Paste a client enquiry to analyse and draft a response..."
          className="w-full p-4 min-h-[160px] resize-y focus:outline-none focus:ring-0 text-gray-900 border-none bg-white"
          disabled={isLoading}
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => onTextChange('')} disabled={!text || isLoading}>
            Clear
          </Button>
        </div>
        <Button 
          variant="primary" 
          onClick={() => onAnalyse(text)} 
          disabled={!text.trim() || isLoading}
        >
          {isLoading ? 'Analysing...' : 'Analyse enquiry'}
          {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
        </Button>
      </div>
    </div>
  );
}
