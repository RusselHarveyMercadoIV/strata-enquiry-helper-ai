import { X, Save, RotateCcw } from 'lucide-react';
import { SYSTEM_PROMPT, FEW_SHOT_EXAMPLES } from '../lib/prompt';
import { useState, useEffect } from 'react';
import { Button } from './ui/Button';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function PromptPanel({ isOpen, onClose }: Props) {
  const [promptText, setPromptText] = useState(SYSTEM_PROMPT);
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const saved = localStorage.getItem('custom_system_prompt');
      if (saved) {
        setPromptText(saved);
      } else {
        setPromptText(SYSTEM_PROMPT);
      }
      setIsSaved(true);
    }
  }, [isOpen]);

  const handleSave = () => {
    localStorage.setItem('custom_system_prompt', promptText);
    setIsSaved(true);
  };

  const handleReset = () => {
    localStorage.removeItem('custom_system_prompt');
    setPromptText(SYSTEM_PROMPT);
    setIsSaved(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50/50">
          <h2 className="text-lg font-semibold text-gray-900">System Prompt & Instructions</h2>
          <button onClick={onClose} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">System Prompt</h3>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={handleReset} className="h-8 px-2 text-xs">
                  <RotateCcw className="w-3 h-3 mr-1" /> Reset
                </Button>
                <Button variant="primary" onClick={handleSave} disabled={isSaved} className="h-8 px-3 text-xs bg-blue-100 text-blue-800 hover:bg-blue-200">
                  <Save className="w-3 h-3 mr-1" /> {isSaved ? 'Saved' : 'Save'}
                </Button>
              </div>
            </div>
            
            <textarea 
              className="w-full h-64 bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-700 font-mono leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors resize-y"
              value={promptText}
              onChange={(e) => {
                setPromptText(e.target.value);
                setIsSaved(false);
              }}
            />
            <p className="mt-2 text-xs text-gray-500">
              Changes will apply to your next analysis.
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Few-Shot Examples ({FEW_SHOT_EXAMPLES.length})</h3>
            <div className="space-y-4">
              {FEW_SHOT_EXAMPLES.map((ex, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                    <span className="text-xs font-medium text-gray-500">Example {idx + 1}</span>
                  </div>
                  <div className="p-4 space-y-4">
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1">INPUT</div>
                      <p className="text-sm text-gray-800 bg-blue-50/50 p-3 rounded-lg border border-blue-100 leading-relaxed">
                        {ex.input}
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-500 mb-1">EXPECTED OUTPUT</div>
                      <pre className="text-xs text-gray-700 bg-gray-50 p-3 rounded-lg overflow-x-auto border border-gray-100 font-mono leading-relaxed">
                        {JSON.stringify(ex.output, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
