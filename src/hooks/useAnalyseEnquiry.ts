import { useState, useCallback } from 'react';
import type { EnquiryAnalysis } from '../types';
import { analyseEnquiry as geminiAnalyseEnquiry } from '../lib/gemini';

export function useAnalyseEnquiry() {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<EnquiryAnalysis | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const analyse = useCallback(async (enquiry: string) => {
    setState('loading');
    setError(null);
    try {
      const data = await geminiAnalyseEnquiry(enquiry);
      setResult(data);
      setState('success');
      return data;
    } catch (err) {
      if (err instanceof Error) {
        setError(err);
      } else {
        setError(new Error(String(err)));
      }
      setState('error');
    }
  }, []);

  const reset = useCallback(() => {
    setState('idle');
    setResult(null);
    setError(null);
  }, []);

  const restoreResult = useCallback((restoredResult: EnquiryAnalysis) => {
    setResult(restoredResult);
    setState('success');
    setError(null);
  }, []);

  return { state, result, error, analyse, reset, restoreResult };
}
