'use client';

import { useState } from 'react';
import { Room, QuotationItem } from '@/types';
import { QuotationTable } from './QuotationTable';
import { useQuotationStore, generateItemId } from '@/stores/useQuotationStore';
import { Button } from '@/components/ui/Button';
import { formatCurrency, totalCost } from '@/lib/calculations';
import { ChevronDown, ChevronRight, Plus, Trash2 } from 'lucide-react';

interface RoomSectionProps {
  room: Room;
  items: QuotationItem[];
}

export function RoomSection({ room, items }: RoomSectionProps) {
  const [collapsed, setCollapsed] = useState(false);
  const addItem = useQuotationStore((s) => s.addItem);
  const removeRoom = useQuotationStore((s) => s.removeRoom);
  const sectionTotal = totalCost(items);

  const handleAddItem = () => {
    addItem({
      id: generateItemId(),
      projectId: room.projectId,
      roomId: room.id,
      itemName: '新品項',
      category: '',
      unit: '式',
      unitPrice: 0,
      quantity: 1,
      status: 'MANUAL',
      sortOrder: items.length + 1,
    });
  };

  return (
    <section id={`room-${room.id}`} className="mb-6 rounded-lg border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-2 text-base font-semibold text-gray-800"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronDown size={18} />}
          {room.roomName}
          <span className="ml-2 text-sm font-normal text-gray-400">
            {items.length} 項 · {formatCurrency(sectionTotal)}
          </span>
        </button>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleAddItem}>
            <Plus size={14} /> 新增品項
          </Button>
          <Button variant="ghost" size="sm" onClick={() => removeRoom(room.id)}>
            <Trash2 size={14} />
          </Button>
        </div>
      </div>
      {!collapsed && (
        <div className="p-2">
          <QuotationTable items={items} />
        </div>
      )}
    </section>
  );
}
