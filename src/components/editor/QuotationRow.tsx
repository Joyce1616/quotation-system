'use client';

import { QuotationItem } from '@/types';
import { useQuotationStore } from '@/stores/useQuotationStore';
import { itemSubtotal, formatCurrency } from '@/lib/calculations';
import { Badge } from '@/components/ui/Badge';
import { Trash2 } from 'lucide-react';

export function QuotationRow({ item }: { item: QuotationItem }) {
  const updateItem = useQuotationStore((s) => s.updateItem);
  const removeItem = useQuotationStore((s) => s.removeItem);

  return (
    <tr className="group border-b border-gray-100 hover:bg-blue-50/30">
      <td className="px-3 py-2">
        <input
          className="w-full bg-transparent text-sm outline-none focus:border-b focus:border-blue-400"
          value={item.itemName}
          onChange={(e) => updateItem(item.id, { itemName: e.target.value })}
        />
      </td>
      <td className="px-3 py-2 text-xs text-gray-500">{item.category}</td>
      <td className="px-3 py-2">
        <input
          className="w-16 bg-transparent text-center text-sm outline-none focus:border-b focus:border-blue-400"
          value={item.unit}
          onChange={(e) => updateItem(item.id, { unit: e.target.value })}
        />
      </td>
      <td className="px-3 py-2">
        <input
          type="number"
          className="w-24 bg-transparent text-right text-sm outline-none focus:border-b focus:border-blue-400"
          value={item.unitPrice}
          onChange={(e) => updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })}
        />
      </td>
      <td className="px-3 py-2">
        <input
          type="number"
          className="w-16 bg-transparent text-right text-sm outline-none focus:border-b focus:border-blue-400"
          value={item.quantity}
          onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) || 0 })}
        />
      </td>
      <td className="px-3 py-2 text-right text-sm font-medium">
        {formatCurrency(itemSubtotal(item))}
      </td>
      <td className="px-3 py-2">
        <Badge status={item.status} />
      </td>
      <td className="px-2 py-2">
        <button
          onClick={() => removeItem(item.id)}
          className="rounded p-1 text-gray-400 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
        >
          <Trash2 size={14} />
        </button>
      </td>
    </tr>
  );
}
