import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Copy, Mail } from 'lucide-react';
import { useState } from 'react';

interface Props {
  text: string;
}

export function SuggestedResponse({ text }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5 text-gray-800" />
          <h2 className="text-lg font-semibold text-gray-900">Suggested response</h2>
        </div>
        <Button variant="secondary" onClick={handleCopy} className="text-gray-700 font-medium">
          <Copy className="w-4 h-4 mr-2" />
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>
      <div className="text-gray-800 whitespace-pre-wrap leading-relaxed text-[15px]">
        {text}
      </div>
    </Card>
  );
}
