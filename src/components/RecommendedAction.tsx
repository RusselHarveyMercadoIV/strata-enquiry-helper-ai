import { Card } from './ui/Card';
import { ClipboardList } from 'lucide-react';

interface Props {
  text: string;
}

export function RecommendedAction({ text }: Props) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <ClipboardList className="w-5 h-5 text-gray-800" />
        <h2 className="text-lg font-semibold text-gray-900">Recommended action</h2>
      </div>
      <p className="text-gray-800 leading-relaxed text-[15px]">
        {text}
      </p>
    </Card>
  );
}
