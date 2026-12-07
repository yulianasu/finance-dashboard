import { useState } from "react";
import type { FormEvent } from "react";
import type {
  TransactionCategory,
  TransactionDraft,
  TransactionType,
} from "../types";
import { CATEGORIES } from "../utils/categories";
import { isValidISODate, todayISO } from "../utils/format";

type TransactionFormProps = {
  onAdd: (draft: TransactionDraft) => void;
};

export default function TransactionForm({ onAdd }: TransactionFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("expense");
  const [category, setCategory] = useState<TransactionCategory>("Еда");
  const [date, setDate] = useState(todayISO);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const numericAmount = Number(amount);

    if (!title.trim()) {
      setError("Введите название операции.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Введите сумму больше нуля.");
      return;
    }

    if (!isValidISODate(date)) {
      setError("Выберите корректную дату.");
      return;
    }

    onAdd({
      title: title.trim(),
      amount: Math.round(numericAmount * 100) / 100,
      type,
      category,
      date,
    });

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Еда");
    setDate(todayISO());
    setError("");
  }

  return (
    <form
      id="transaction-form"
      onSubmit={handleSubmit}
      className="mt-6 rounded-2xl bg-white p-6 text-slate-900"
    >
      <h2 className="text-2xl font-semibold tracking-tight">
        Новая операция
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Название
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Например, продукты"
            required
            maxLength={100}
            className="min-w-0 rounded-lg border border-slate-300 p-3"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Сумма
          <input
            type="number"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Например, 1500"
            min="0.01"
            step="0.01"
            required
            className="min-w-0 rounded-lg border border-slate-300 p-3"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Дата
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            className="min-w-0 rounded-lg border border-slate-300 p-3"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Тип
          <select
            value={type}
            onChange={(event) => {
              const nextType = event.target.value;

              if (nextType === "income" || nextType === "expense") {
                setType(nextType);
                setCategory(nextType === "income" ? "Зарплата" : "Еда");
              }
            }}
            className="min-w-0 rounded-lg border border-slate-300 bg-white p-3"
          >
            <option value="expense">Расход</option>
            <option value="income">Доход</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          Категория
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as TransactionCategory)
            }
            className="min-w-0 rounded-lg border border-slate-300 bg-white p-3"
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-5 rounded-xl bg-[#09318D] px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
      >
        Сохранить операцию
      </button>
    </form>
  );
}
