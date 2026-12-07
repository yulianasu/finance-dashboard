import { lazy, Suspense } from "react";
import BudgetPanel from "./components/BudgetPanel";
import PeriodFilter from "./components/PeriodFilter";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import { useFinanceDashboard } from "./hooks/useFinanceDashboard";

const AnalyticsCharts = lazy(
  () => import("./components/AnalyticsCharts"),
);

function AnalyticsChartsFallback() {
  return (
    <section className="mt-8" aria-hidden="true">
      <h2 className="text-2xl font-semibold tracking-tight">
        Аналитика
      </h2>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="h-[25rem] animate-pulse rounded-2xl bg-white/70" />
        <div className="h-[25rem] animate-pulse rounded-2xl bg-white/70" />
      </div>
    </section>
  );
}

function App() {
  const dashboard = useFinanceDashboard();

  return (
    <main className="dashboard-background min-h-screen px-5 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F59ACC]">
              личные финансы
            </p>

            <h1 className="mt-1 font-script text-5xl font-semibold italic leading-[1.15] tracking-tight sm:text-6xl">
              Мой бюджет
            </h1>
          </div>

          <button
            type="button"
            onClick={() =>
              dashboard.setIsFormOpen((previous) => !previous)
            }
            aria-expanded={dashboard.isFormOpen}
            aria-controls="transaction-form"
            className="rounded-xl bg-[#F59ACC] px-5 py-3 font-semibold text-slate-900 transition hover:bg-pink-200"
          >
            {dashboard.isFormOpen
              ? "Закрыть форму"
              : "+ Добавить операцию"}
          </button>
        </header>

        {dashboard.storageError && (
          <p
            role="alert"
            className="mt-6 rounded-xl bg-white p-4 text-sm text-red-700"
          >
            {dashboard.storageError}
          </p>
        )}

        {dashboard.isFormOpen && (
          <TransactionForm
            onAdd={dashboard.addTransaction}
          />
        )}

        <SummaryCards
          income={dashboard.income}
          expense={dashboard.expense}
          balance={dashboard.balance}
        />

        <Suspense fallback={<AnalyticsChartsFallback />}>
          <AnalyticsCharts
            transactions={dashboard.filteredTransactions}
          />
        </Suspense>

        <BudgetPanel
          transactions={dashboard.transactions}
          limits={dashboard.limits}
          onLimitChange={dashboard.changeLimit}
        />

        <TransactionList
          transactions={dashboard.sortedTransactions}
          onDelete={dashboard.deleteTransaction}
          onExport={dashboard.exportCsv}
        />

        <PeriodFilter
          from={dashboard.filterFrom}
          to={dashboard.filterTo}
          onChange={dashboard.changePeriod}
          onReset={dashboard.resetPeriod}
          shownCount={dashboard.filteredTransactions.length}
          totalCount={dashboard.transactions.length}
        />
      </div>
    </main>
  );
}

export default App;