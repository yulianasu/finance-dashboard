import { useMemo } from "react";
import type { BudgetLimits, Transaction, TransactionCategory } from "../types";
import { expensesByCategoryInMonth } from "../utils/analytics";
import { CATEGORY_COLORS, EXPENSE_CATEGORIES } from "../utils/categories";
import { formatAmount, todayISO } from "../utils/format";

type BudgetPanelProps = {
  transactions: Transaction[];
  limits: BudgetLimits;
  onLimitChange: (category: TransactionCategory, value: number) => void;
};

type LimitStatus = "none" | "ok" | "warning" | "over";

function monthTitle(month: string): string {
  return new Date(`${month}-01T00:00:00`).toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric",
  });
}

export default function BudgetPanel({
  transactions,
  limits,
  onLimitChange,
}: BudgetPanelProps) {
  const month = todayISO().slice(0, 7);

  const spentByCategory = useMemo(
    () => expensesByCategoryInMonth(transactions, month),
    [transactions, month],
  );

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold tracking-tight">
        Бюджет месяца
        <span className="mt-1 block text-base font-normal text-blue-100">
          {monthTitle(month)}
        </span>
      </h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {EXPENSE_CATEGORIES.map((category) => {
          const spent = spentByCategory.get(category) ?? 0;
          const limit = limits[category] ?? 0;
          const percent =
            limit > 0 ? Math.round((spent / limit) * 100) : null;

          const status: LimitStatus =
            percent === null
              ? "none"
              : percent > 100
                ? "over"
                : percent >= 80
                  ? "warning"
                  : "ok";

          const barClass = {
            none: "bg-slate-200",
            ok: "bg-emerald-500",
            warning: "bg-amber-500",
            over: "bg-red-600",
          }[status];

          return (
            <article
              key={category}
              className="rounded-2xl bg-white p-5 text-slate-900 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 font-semibold">
                  <span
                    aria-hidden="true"
                    className="inline-block size-3 shrink-0 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[category] }}
                  />
                  {category}
                </p>

                <label className="flex items-center gap-2 text-sm text-slate-500">
                  Лимит, ₽
                  <input
                    type="number"
                    min="0"
                    step="100"
                    value={limit > 0 ? limit : ""}
                    placeholder="нет"
                    onChange={(event) =>
                      onLimitChange(category, Number(event.target.value) || 0)
                    }
                    className="w-28 rounded-lg border border-slate-300 p-2 text-right"
                  />
                </label>
              </div>

              {percent !== null && (
                <div
                  role="progressbar"
                  aria-label={`Освоение лимита: ${category}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.min(percent, 100)}
                  className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"
                >
                  <div
                    className={`h-full rounded-full transition-all ${barClass}`}
                    style={{ width: `${Math.min(percent, 100)}%` }}
                  />
                </div>
              )}

              <p className="mt-3 text-sm tabular-nums text-slate-600">
                Потрачено {formatAmount(spent)} ₽
                {limit > 0 &&
                  ` из ${formatAmount(limit)} ₽ · ${percent}%`}
              </p>

              {status === "over" && (
                <p role="alert" className="mt-1 text-sm font-semibold text-red-600">
                  Перерасход на {formatAmount(spent - limit)} ₽
                </p>
              )}
              {status === "warning" && (
                <p className="mt-1 text-sm font-semibold text-amber-600">
                  Лимит почти исчерпан
                </p>
              )}
              {status === "none" && (
                <p className="mt-1 text-sm text-slate-400">
                  Лимит не задан
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
