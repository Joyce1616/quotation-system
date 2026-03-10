'use client';

import { useQuotationStore } from '@/stores/useQuotationStore';
import { EditorToolbar } from './EditorToolbar';
import { RoomSection } from './RoomSection';

export function QuotationEditor() {
  const rooms = useQuotationStore((s) => s.rooms);
  const items = useQuotationStore((s) => s.items);

  const sortedRooms = [...rooms].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div>
      <EditorToolbar />
      {sortedRooms.map((room) => (
        <RoomSection
          key={room.id}
          room={room}
          items={items.filter((i) => i.roomId === room.id)}
        />
      ))}
    </div>
  );
}
