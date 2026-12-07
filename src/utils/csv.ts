import type { Transaction } from "../types";

const HEADERS = ["Дата", "Описание", "Категория", "Тип", "Сумма"];

function escapeCell(value: string): string {
  if (/[";\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }

  return value;
}

export function buildCsv(transactions: Transaction[]): string {
  const rows = transactions.map((transaction) =>
    [
      transaction.date,
      escapeCell(transaction.title),
      transaction.category,
      transaction.type === "income" ? "Доход" : "Расход",
      // 640.5 -> "640,5": the Russian locale decimal comma.
      String(transaction.amount).replace(".", ","),
    ].join(";"),
  );

  return `\uFEFF${[HEADERS.join(";"), ...rows].join("\r\n")}`;
}

export function downloadCsv(content: string, filename: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
