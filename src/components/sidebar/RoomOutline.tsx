'use client';

import { useQuotationStore } from '@/stores/useQuotationStore';
import { LayoutList } from 'lucide-react';

export function RoomOutline() {
  const rooms = useQuotationStore((s) => s.rooms);
  const items = useQuotationStore((s) => s.items);
  const activeRoomId = useQuotationStore((s) => s.activeRoomId);
  const setActiveRoomId = useQuotationStore((s) => s.setActiveRoomId);

  const handleClick = (roomId: string) => {
    setActiveRoomId(roomId);
    const el = document.getElementById(`room-${roomId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-500 uppercase tracking-wide">
        <LayoutList size={16} />
        空間列表
      </div>
      <ul className="space-y-1">
        {rooms.map((room) => {
          const count = items.filter((i) => i.roomId === room.id).length;
          const isActive = activeRoomId === room.id;
          return (
            <li key={room.id}>
              <button
                onClick={() => handleClick(room.id)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-100 text-blue-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{room.roomName}</span>
                <span className="rounded-full bg-gray-200 px-2 py-0.5 text-xs text-gray-500">
                  {count}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
