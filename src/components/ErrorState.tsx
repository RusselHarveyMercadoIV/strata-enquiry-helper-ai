import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './ui/Button';

interface Props {
  error: Error;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: Props) {
  const isValidationErr = error.name === 'ValidationError';
  // @ts-expect-error custom property from ValidationError class
  const rawOutput = isValidationErr ? error.rawOutput : null;

  return (
    <div className="bg-red-50 rounded-xl border border-red-200 p-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-6 h-6 text-red-600 mt-0.5 shrink-0" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-red-900">Analysis failed</h3>
          <p className="mt-1 text-red-700 mb-4">{error.message}</p>
          
          <Button onClick={onRetry} variant="secondary" className="bg-white text-red-700 hover:bg-red-50 border-red-200">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try again
          </Button>

          {isValidationErr && rawOutput && (
            <details className="mt-6 text-sm">
              <summary className="text-red-800 font-medium cursor-pointer hover:text-red-900">
                View raw model output (for debugging)
              </summary>
              <pre className="mt-2 p-4 bg-white/50 border border-red-200 rounded-lg overflow-x-auto text-red-900 text-xs">
                {typeof rawOutput === 'string' ? rawOutput : JSON.stringify(rawOutput, null, 2)}
              </pre>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
