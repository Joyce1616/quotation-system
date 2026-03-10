'use client';

import { Sparkles } from 'lucide-react';

export function AiSuggestionPanel() {
  return (
    <div className="mt-6 rounded-lg border border-dashed border-purple-300 bg-purple-50 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-purple-700">
        <Sparkles size={16} />
        AI 智慧建議
      </div>
      <p className="mt-2 text-xs text-purple-500">即將推出 — 根據空間與風格自動推薦品項與估價</p>
    </div>
  );
}
