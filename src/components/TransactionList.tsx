import type { Transaction } from "../types";
import { formatAmount, formatDate } from "../utils/format";

type TransactionListProps = {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  onExport: () => void;
};

export default function TransactionList({
  transactions,
  onDelete,
  onExport,
}: TransactionListProps) {
  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          Последние операции
        </h2>

        <button
          type="button"
          onClick={onExport}
          disabled={transactions.length === 0}
          className="rounded-xl border border-white/50 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Экспорт в CSV
        </button>
      </div>

      <div className="mt-4 rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
        {transactions.length === 0 ? (
          <p className="py-6 text-center text-slate-500">
            Операций пока нет. Добавьте первую через кнопку в шапке.
          </p>
        ) : (
          transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 py-4 last:border-0"
            >
              <div className="min-w-0">
                <p className="break-words font-semibold">
                  {transaction.title}
                </p>
                <p className="text-sm text-slate-500">
                  {transaction.category} ·{" "}
                  {transaction.type === "income" ? "Доход" : "Расход"} ·{" "}
                  {formatDate(transaction.date)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <p
                  className={
                    transaction.type === "income"
                      ? "font-semibold tabular-nums text-blue-700"
                      : "font-semibold tabular-nums text-pink-600"
                  }
                >
                  {transaction.type === "income" ? "+" : "−"}
                  {formatAmount(transaction.amount)} ₽
                </p>

                <button
                  type="button"
                  onClick={() => onDelete(transaction.id)}
                  aria-label={`Удалить операцию ${transaction.title}`}
                  className="rounded px-2 py-2 text-sm text-slate-500 transition hover:text-pink-600"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
