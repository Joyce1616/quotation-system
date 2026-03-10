import { create } from 'zustand';
import { Room, QuotationItem } from '@/types';
import { mockRooms, mockItems } from '@/data/mockData';

interface QuotationState {
  rooms: Room[];
  items: QuotationItem[];
  activeRoomId: string | null;
  setActiveRoomId: (id: string | null) => void;
  addRoom: (room: Room) => void;
  removeRoom: (roomId: string) => void;
  addItem: (item: QuotationItem) => void;
  updateItem: (id: string, updates: Partial<QuotationItem>) => void;
  removeItem: (id: string) => void;
  loadMockData: () => void;
}

let itemCounter = 100;
let roomCounter = 100;

export function generateItemId() {
  return `item-${++itemCounter}`;
}

export function generateRoomId() {
  return `room-${++roomCounter}`;
}

export const useQuotationStore = create<QuotationState>((set) => ({
  rooms: [],
  items: [],
  activeRoomId: null,
  setActiveRoomId: (id) => set({ activeRoomId: id }),
  addRoom: (room) =>
    set((state) => ({ rooms: [...state.rooms, room] })),
  removeRoom: (roomId) =>
    set((state) => ({
      rooms: state.rooms.filter((r) => r.id !== roomId),
      items: state.items.filter((i) => i.roomId !== roomId),
    })),
  addItem: (item) =>
    set((state) => ({ items: [...state.items, item] })),
  updateItem: (id, updates) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    })),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
  loadMockData: () =>
    set({ rooms: mockRooms, items: mockItems }),
}));
