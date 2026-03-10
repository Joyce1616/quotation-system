'use client';

import { ReactNode } from 'react';

interface ThreeColumnLayoutProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
}

export function ThreeColumnLayout({ left, center, right }: ThreeColumnLayoutProps) {
  return (
    <div className="grid h-[calc(100vh-56px)] grid-cols-[280px_1fr_320px]">
      <aside className="overflow-y-auto border-r border-gray-200 bg-gray-50 p-4">
        {left}
      </aside>
      <main className="overflow-y-auto p-6">{center}</main>
      <aside className="overflow-y-auto border-l border-gray-200 bg-gray-50 p-4">
        {right}
      </aside>
    </div>
  );
}
