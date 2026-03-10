'use client';

import { RoomOutline } from './RoomOutline';
import { AiSuggestionPanel } from './AiSuggestionPanel';

export function LeftSidebar() {
  return (
    <div className="flex flex-col h-full">
      <RoomOutline />
      <div className="mt-auto">
        <AiSuggestionPanel />
      </div>
    </div>
  );
}
