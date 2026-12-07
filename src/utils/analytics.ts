import type { Transaction, TransactionCategory } from "../types";

export type CategorySlice = {
  name: TransactionCategory;
  value: number;
};

export function expensesByCategory(
  transactions: Transaction[],
): CategorySlice[] {
  const totals = new Map<TransactionCategory, number>();

  for (const transaction of transactions) {
    if (transaction.type !== "expense") continue;

    totals.set(
      transaction.category,
      (totals.get(transaction.category) ?? 0) + transaction.amount,
    );
  }

  return [...totals.entries()]
    .map(([name, value]) => ({
      name,
      value: Math.round(value * 100) / 100,
    }))
    .sort((first, second) => second.value - first.value);
}

export type MonthTotals = {
  month: string;
  label: string;
  income: number;
  expense: number;
};

export function monthlyTotals(
  transactions: Transaction[],
): MonthTotals[] {
  const byMonth = new Map<
    string,
    { income: number; expense: number }
  >();

  for (const transaction of transactions) {
    const month = transaction.date.slice(0, 7);
    const current = byMonth.get(month) ?? { income: 0, expense: 0 };

    if (transaction.type === "income") {
      current.income += transaction.amount;
    } else {
      current.expense += transaction.amount;
    }

    byMonth.set(month, current);
  }

  return [...byMonth.entries()]
    .sort(([first], [second]) => (first < second ? -1 : 1))
    .map(([month, totals]) => ({
      month,
      label: monthLabel(month),
      income: Math.round(totals.income * 100) / 100,
      expense: Math.round(totals.expense * 100) / 100,
    }));
}

function monthLabel(month: string): string {
  return new Date(`${month}-01T00:00:00`).toLocaleDateString("ru-RU", {
    month: "short",
  });
}

export function filterByPeriod(
  transactions: Transaction[],
  from: string,
  to: string,
): Transaction[] {
  if (!from && !to) return transactions;

  return transactions.filter((transaction) => {
    if (from && transaction.date < from) return false;
    if (to && transaction.date > to) return false;
    return true;
  });
}

export function expensesByCategoryInMonth(
  transactions: Transaction[],
  month: string,
): Map<TransactionCategory, number> {
  const totals = new Map<TransactionCategory, number>();

  for (const transaction of transactions) {
    if (transaction.type !== "expense") continue;
    if (transaction.date.slice(0, 7) !== month) continue;

    totals.set(
      transaction.category,
      (totals.get(transaction.category) ?? 0) + transaction.amount,
    );
  }

  return totals;
}
