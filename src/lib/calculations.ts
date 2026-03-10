import { QuotationItem } from '@/types';

export function itemSubtotal(item: QuotationItem): number {
  return item.unitPrice * item.quantity;
}

export function totalCost(items: QuotationItem[]): number {
  return items.reduce((sum, item) => sum + itemSubtotal(item), 0);
}

export function quotationPrice(cost: number, targetMargin: number): number {
  if (targetMargin >= 1) return Infinity;
  return cost / (1 - targetMargin);
}

export function currentMargin(cost: number, price: number): number {
  if (price === 0) return 0;
  return (price - cost) / price;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
