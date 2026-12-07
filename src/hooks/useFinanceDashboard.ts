import { useEffect, useMemo, useState } from "react";
import type {
  BudgetLimits,
  Transaction,
  TransactionCategory,
  TransactionDraft,
} from "../types";
import { transactions as initialTransactions } from "../transactions";
import { filterByPeriod } from "../utils/analytics";
import { CATEGORIES } from "../utils/categories";
import { isValidISODate, todayISO } from "../utils/format";
import { buildCsv, downloadCsv } from "../utils/csv";

const STORAGE_KEY = "finance-transactions";
const LIMITS_KEY = "finance-budget-limits";

function parseTransaction(item: unknown): Transaction | null {
  if (item === null || typeof item !== "object") {
    return null;
  }

  const candidate = item as Partial<Transaction>;

  if (
    typeof candidate.id !== "number" ||
    typeof candidate.title !== "string" ||
    typeof candidate.amount !== "number" ||
    !Number.isFinite(candidate.amount) ||
    candidate.amount <= 0 ||
    (candidate.type !== "income" && candidate.type !== "expense")
  ) {
    return null;
  }

  return {
    id: candidate.id,
    title: candidate.title,
    amount: candidate.amount,
    type: candidate.type,
    category:
      candidate.category && CATEGORIES.includes(candidate.category)
        ? candidate.category
        : "Прочее",
    date:
      candidate.date && isValidISODate(candidate.date)
        ? candidate.date
        : todayISO(),
  };
}

function loadTransactions(): Transaction[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return initialTransactions;
    }

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return initialTransactions;
    }

    return parsed
      .map(parseTransaction)
      .filter((item): item is Transaction => item !== null);
  } catch {
    return initialTransactions;
  }
}

function loadBudgetLimits(): BudgetLimits {
  try {
    const saved = localStorage.getItem(LIMITS_KEY);

    if (!saved) {
      return {};
    }

    const parsed: unknown = JSON.parse(saved);

    if (
      parsed === null ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return {};
    }

    const limits: BudgetLimits = {};

    for (const [key, value] of Object.entries(parsed)) {
      if (
        CATEGORIES.includes(key as TransactionCategory) &&
        typeof value === "number" &&
        Number.isFinite(value) &&
        value > 0
      ) {
        limits[key as TransactionCategory] = value;
      }
    }

    return limits;
  } catch {
    return {};
  }
}

export function useFinanceDashboard() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(loadTransactions);

  const [limits, setLimits] =
    useState<BudgetLimits>(loadBudgetLimits);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [storageError, setStorageError] = useState("");

  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions),
      );

      // The effect syncs React state to localStorage (an external
      // system); clearing the previous error on success is part of
      // that sync, which is the one legit reason to setState here.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageError("");
    } catch {
      setStorageError(
        "Не удалось сохранить операции в браузере.",
      );
    }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(
        LIMITS_KEY,
        JSON.stringify(limits),
      );

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageError("");
    } catch {
      setStorageError(
        "Не удалось сохранить лимиты бюджета.",
      );
    }
  }, [limits]);

  const filteredTransactions = useMemo(
    () => filterByPeriod(transactions, filterFrom, filterTo),
    [transactions, filterFrom, filterTo],
  );

  const income = useMemo(
    () =>
      filteredTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce(
          (total, transaction) => total + transaction.amount,
          0,
        ),
    [filteredTransactions],
  );

  const expense = useMemo(
    () =>
      filteredTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce(
          (total, transaction) => total + transaction.amount,
          0,
        ),
    [filteredTransactions],
  );

  const balance = income - expense;

  const sortedTransactions = useMemo(
    () =>
      [...filteredTransactions].sort((first, second) =>
        first.date === second.date
          ? second.id - first.id
          : first.date < second.date
            ? 1
            : -1,
      ),
    [filteredTransactions],
  );

  function addTransaction(draft: TransactionDraft) {
    setTransactions((previous) => {
      const newTransaction: Transaction = {
        id: Math.max(
          Date.now(),
          ...previous.map((item) => item.id + 1),
        ),
        ...draft,
      };

      return [newTransaction, ...previous];
    });

    setIsFormOpen(false);
  }

  function deleteTransaction(id: number) {
    setTransactions((previous) =>
      previous.filter((transaction) => transaction.id !== id),
    );
  }

  function changeLimit(
    category: TransactionCategory,
    value: number,
  ) {
    setLimits((previous) => {
      const next = { ...previous };

      if (value > 0) {
        next[category] = Math.round(value * 100) / 100;
      } else {
        delete next[category];
      }

      return next;
    });
  }

  function exportCsv() {
    downloadCsv(
      buildCsv(sortedTransactions),
      `finance-report-${todayISO()}.csv`,
    );
  }

  function changePeriod(from: string, to: string) {
    setFilterFrom(from);
    setFilterTo(to);
  }

  function resetPeriod() {
    setFilterFrom("");
    setFilterTo("");
  }

  return {
    transactions,
    limits,
    isFormOpen,
    storageError,

    filterFrom,
    filterTo,

    filteredTransactions,
    sortedTransactions,

    income,
    expense,
    balance,

    setIsFormOpen,
    addTransaction,
    deleteTransaction,
    changeLimit,
    exportCsv,
    changePeriod,
    resetPeriod,
  };
}