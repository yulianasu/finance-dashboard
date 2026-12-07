import type { TransactionCategory } from "../types";

export const CATEGORIES: TransactionCategory[] = [
  "Зарплата",
  "Подработка",
  "Еда",
  "Транспорт",
  "Жильё",
  "Здоровье",
  "Развлечения",
  "Прочее",
];

export const EXPENSE_CATEGORIES: TransactionCategory[] = [
  "Еда",
  "Транспорт",
  "Жильё",
  "Здоровье",
  "Развлечения",
  "Прочее",
];

export const CATEGORY_COLORS: Record<TransactionCategory, string> = {
  "Зарплата": "#1D4ED8",
  "Подработка": "#0EA5E9",
  "Еда": "#F59E0B",
  "Транспорт": "#14B8A6",
  "Жильё": "#8B5CF6",
  "Здоровье": "#10B981",
  "Развлечения": "#EC4899",
  "Прочее": "#64748B",
};
