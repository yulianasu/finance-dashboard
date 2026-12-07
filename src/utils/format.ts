export function formatAmount(value: number): string {
  return value.toLocaleString("ru-RU", {
    maximumFractionDigits: 2,
  });
}

export function isValidISODate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  return !Number.isNaN(new Date(`${value}T00:00:00`).getTime());
}

export function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);

  return local.toISOString().slice(0, 10);
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
