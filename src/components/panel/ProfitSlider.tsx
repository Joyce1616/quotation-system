'use client';

import { useProjectStore } from '@/stores/useProjectStore';
import { Slider } from '@/components/ui/Slider';

export function ProfitSlider() {
  const targetMargin = useProjectStore((s) => s.currentProject?.targetMargin ?? 0.3);
  const setTargetMargin = useProjectStore((s) => s.setTargetMargin);

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <Slider
        label="目標利潤率"
        value={Math.round(targetMargin * 100)}
        min={0}
        max={60}
        step={1}
        onChange={(v) => setTargetMargin(v / 100)}
      />
    </div>
  );
}
