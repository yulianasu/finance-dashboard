import { formatAmount } from "../utils/format";

type SummaryCardsProps = {
  income: number;
  expense: number;
  balance: number;
};

function MoneyValue({
  value,
  className,
}: {
  value: number;
  className: string;
}) {
  return (
    <p
      className={`mt-3 break-words font-script text-4xl font-bold italic ${className}`}
    >
      <span className="lining-nums tabular-nums [-webkit-text-stroke:1px_currentColor]">
        {formatAmount(value)}
      </span>
      <span className="ml-2 font-sans text-2xl font-semibold not-italic">
        ₽
      </span>
    </p>
  );
}

export default function SummaryCards({
  income,
  expense,
  balance,
}: SummaryCardsProps) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold tracking-tight">
        Обзор финансов
      </h2>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Баланс
          </p>
          <MoneyValue value={balance} className="" />
        </article>

        <article className="rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Доходы
          </p>
          <MoneyValue value={income} className="text-blue-700" />
        </article>

        <article className="rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
            Расходы
          </p>
          <MoneyValue value={expense} className="text-pink-600" />
        </article>
      </div>
    </section>
  );
}
