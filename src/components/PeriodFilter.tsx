import { isValidISODate } from "../utils/format";

type PeriodFilterProps = {
  from: string;
  to: string;
  onChange: (from: string, to: string) => void;
  onReset: () => void;
  shownCount: number;
  totalCount: number;
};

export default function PeriodFilter({
  from,
  to,
  onChange,
  onReset,
  shownCount,
  totalCount,
}: PeriodFilterProps) {
  const isActive = from !== "" || to !== "";
  const isReversed =
    isValidISODate(from) && isValidISODate(to) && from > to;

  return (
    <section className="mt-8 rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
      <div className="flex flex-wrap items-end gap-4">
        <h2 className="mr-auto text-2xl font-semibold tracking-tight">
          Период
        </h2>

        <label className="flex flex-col gap-2 text-sm font-medium">
          С даты
          <input
            type="date"
            value={from}
            onChange={(event) => onChange(event.target.value, to)}
            className="min-w-0 rounded-lg border border-slate-300 p-3"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium">
          По дату
          <input
            type="date"
            value={to}
            onChange={(event) => onChange(from, event.target.value)}
            className="min-w-0 rounded-lg border border-slate-300 p-3"
          />
        </label>

        {isActive && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-xl border border-slate-300 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Сбросить
          </button>
        )}
      </div>

      <p className="mt-3 text-sm text-slate-500" aria-live="polite">
        {isReversed
          ? "Начальная дата позже конечной — выберите корректный период."
          : `Показано операций: ${shownCount} из ${totalCount}.`}
      </p>
    </section>
  );
}
