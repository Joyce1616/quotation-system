'use client';

import { useQuotationStore } from '@/stores/useQuotationStore';
import { useProjectStore } from '@/stores/useProjectStore';
import { totalCost, quotationPrice, formatCurrency } from '@/lib/calculations';
import { Calculator } from 'lucide-react';

export function CostSummary() {
  const items = useQuotationStore((s) => s.items);
  const targetMargin = useProjectStore((s) => s.currentProject?.targetMargin ?? 0.3);

  const cost = totalCost(items);
  const price = quotationPrice(cost, targetMargin);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
        <Calculator size={16} />
        費用總覽
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">預估總成本</span>
          <span className="text-lg font-bold text-gray-800">{formatCurrency(cost)}</span>
        </div>
        <div className="border-t border-gray-100 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">對外報價</span>
            <span className="text-xl font-bold text-blue-600">{formatCurrency(price)}</span>
          </div>
        </div>
        <p className="text-xs text-gray-400">報價 = 總成本 ÷ (1 - 目標利潤率)</p>
      </div>
    </div>
  );
}
