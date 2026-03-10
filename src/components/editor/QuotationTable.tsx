'use client';

import { QuotationItem } from '@/types';
import { QuotationRow } from './QuotationRow';

export function QuotationTable({ items }: { items: QuotationItem[] }) {
  if (items.length === 0) {
    return (
      <p className="py-4 text-center text-sm text-gray-400">尚無品項，點擊上方按鈕新增</p>
    );
  }

  return (
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase">
          <th className="px-3 py-2">品項名稱</th>
          <th className="px-3 py-2">工種</th>
          <th className="px-3 py-2 text-center">單位</th>
          <th className="px-3 py-2 text-right">單價</th>
          <th className="px-3 py-2 text-right">數量</th>
          <th className="px-3 py-2 text-right">小計</th>
          <th className="px-3 py-2">狀態</th>
          <th className="w-8"></th>
        </tr>
      </thead>
      <tbody>
        {items
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((item) => (
            <QuotationRow key={item.id} item={item} />
          ))}
      </tbody>
    </table>
  );
}
