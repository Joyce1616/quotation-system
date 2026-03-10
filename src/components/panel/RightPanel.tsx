'use client';

import { CostSummary } from './CostSummary';
import { ProfitMarginCard } from './ProfitMarginCard';
import { ProfitSlider } from './ProfitSlider';

export function RightPanel() {
  return (
    <div className="space-y-4">
      <CostSummary />
      <ProfitMarginCard />
      <ProfitSlider />
    </div>
  );
}
