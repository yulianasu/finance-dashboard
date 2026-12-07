import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Transaction } from "../types";
import { expensesByCategory, monthlyTotals } from "../utils/analytics";
import { CATEGORY_COLORS } from "../utils/categories";
import { formatAmount } from "../utils/format";

type AnalyticsChartsProps = {
  transactions: Transaction[];
};

export default function AnalyticsCharts({
  transactions,
}: AnalyticsChartsProps) {
  const categorySlices = useMemo(
    () => expensesByCategory(transactions),
    [transactions],
  );
  const months = useMemo(
    () => monthlyTotals(transactions),
    [transactions],
  );

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold tracking-tight">Аналитика</h2>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
          <h3 className="text-lg font-semibold">Расходы по категориям</h3>

          {categorySlices.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              Пока нет расходов — диаграмма появится, когда добавишь
              первую трату.
            </p>
          ) : (
            <div className="mt-2 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categorySlices}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="45%"
                    outerRadius="72%"
                    paddingAngle={2}
                    labelLine={false}
                    label={({ percent }) =>
                      `${Math.round((percent ?? 0) * 100)}%`
                    }
                  >
                    {categorySlices.map((slice) => (
                      <Cell
                        key={slice.name}
                        fill={CATEGORY_COLORS[slice.name]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) =>
                      `${formatAmount(Number(value))} ₽`
                    }
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </article>

        <article className="rounded-2xl bg-white p-6 text-slate-900 shadow-sm">
          <h3 className="text-lg font-semibold">Динамика по месяцам</h3>

          {months.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              Добавь операции — здесь появится график.
            </p>
          ) : (
            <div className="mt-2 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={months}
                  margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "#475569", fontSize: 12 }}
                  />
                  <YAxis
                    width={70}
                    tick={{ fill: "#475569", fontSize: 12 }}
                    tickFormatter={(value) => formatAmount(Number(value))}
                  />
                  <Tooltip
                    formatter={(value) =>
                      `${formatAmount(Number(value))} ₽`
                    }
                    cursor={{ fill: "rgba(148, 163, 184, 0.15)" }}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e2e8f0",
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="income"
                    name="Доходы"
                    fill="#1D4ED8"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                  <Bar
                    dataKey="expense"
                    name="Расходы"
                    fill="#DB2777"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
