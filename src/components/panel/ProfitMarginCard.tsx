'use client';

import { useQuotationStore } from '@/stores/useQuotationStore';
import { useProjectStore } from '@/stores/useProjectStore';
import { totalCost, quotationPrice, currentMargin } from '@/lib/calculations';
import { TrendingUp } from 'lucide-react';

export function ProfitMarginCard() {
  const items = useQuotationStore((s) => s.items);
  const targetMargin = useProjectStore((s) => s.currentProject?.targetMargin ?? 0.3);

  const cost = totalCost(items);
  const price = quotationPrice(cost, targetMargin);
  const margin = currentMargin(cost, price);

  const marginPct = (margin * 100).toFixed(1);
  const targetPct = (targetMargin * 100).toFixed(1);
  const isOnTarget = margin >= targetMargin;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
        <TrendingUp size={16} />
        毛利率
      </div>
      <div className="text-center">
        <span className={`text-3xl font-bold ${isOnTarget ? 'text-green-600' : 'text-red-500'}`}>
          {marginPct}%
        </span>
        <p className="mt-1 text-xs text-gray-400">目標：{targetPct}%</p>
      </div>
    </div>
  );
}
