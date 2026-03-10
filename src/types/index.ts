export type ItemStatus = 'MANUAL' | 'AI_SUGGESTED' | 'CONFIRMED';

export interface Project {
  id: string;
  projectName: string;
  clientName: string;
  areaPing: number;
  houseCondition: string;
  style: string;
  targetMargin: number; // 0–1
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  projectId: string;
  roomName: string;
  sortOrder: number;
}

export interface QuotationItem {
  id: string;
  projectId: string;
  roomId: string | null;
  itemName: string;
  category: string;
  unit: string;
  unitPrice: number;
  quantity: number;
  status: ItemStatus;
  sortOrder: number;
}
