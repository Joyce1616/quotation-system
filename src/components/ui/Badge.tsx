'use client';

import { ItemStatus } from '@/types';

const statusConfig: Record<ItemStatus, { label: string; className: string }> = {
  MANUAL: {
    label: '手動',
    className: 'bg-gray-100 text-gray-600',
  },
  AI_SUGGESTED: {
    label: 'AI 建議',
    className: 'bg-purple-100 text-purple-700',
  },
  CONFIRMED: {
    label: '已確認',
    className: 'bg-green-100 text-green-700',
  },
};

export function Badge({ status }: { status: ItemStatus }) {
  const config = statusConfig[status];
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  );
}
