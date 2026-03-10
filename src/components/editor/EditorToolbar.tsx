'use client';

import { useQuotationStore, generateRoomId, generateItemId } from '@/stores/useQuotationStore';
import { useProjectStore } from '@/stores/useProjectStore';
import { Button } from '@/components/ui/Button';
import { Plus, Home } from 'lucide-react';

export function EditorToolbar() {
  const addRoom = useQuotationStore((s) => s.addRoom);
  const addItem = useQuotationStore((s) => s.addItem);
  const rooms = useQuotationStore((s) => s.rooms);
  const currentProject = useProjectStore((s) => s.currentProject);

  const handleAddRoom = () => {
    if (!currentProject) return;
    addRoom({
      id: generateRoomId(),
      projectId: currentProject.id,
      roomName: `新空間 ${rooms.length + 1}`,
      sortOrder: rooms.length + 1,
    });
  };

  const handleAddGlobalItem = () => {
    if (!currentProject) return;
    const globalRoom = rooms.find((r) => r.roomName === '全室');
    addItem({
      id: generateItemId(),
      projectId: currentProject.id,
      roomId: globalRoom?.id ?? null,
      itemName: '新品項',
      category: '',
      unit: '式',
      unitPrice: 0,
      quantity: 1,
      status: 'MANUAL',
      sortOrder: 0,
    });
  };

  return (
    <div className="mb-4 flex items-center gap-3">
      <Button variant="primary" size="sm" onClick={handleAddRoom}>
        <Home size={14} /> 新增空間
      </Button>
      <Button variant="secondary" size="sm" onClick={handleAddGlobalItem}>
        <Plus size={14} /> 新增品項（全室）
      </Button>
    </div>
  );
}
