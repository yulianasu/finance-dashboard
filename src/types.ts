export type TransactionType = "income" | "expense";

export type TransactionCategory =
  | "Зарплата"
  | "Подработка"
  | "Еда"
  | "Транспорт"
  | "Жильё"
  | "Здоровье"
  | "Развлечения"
  | "Прочее";

export type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
};

export type TransactionDraft = Omit<Transaction, "id">;
export type BudgetLimits = Partial<Record<TransactionCategory, number>>;
