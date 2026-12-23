const options = (extra: Intl.DateTimeFormatOptions): Intl.DateTimeFormatOptions => ({
  timeZone: "UTC",
  month: "long",
  year: "numeric",
  ...extra,
});

const withDay = new Intl.DateTimeFormat("id-ID", options({ day: "numeric" }));
const withWeekday = new Intl.DateTimeFormat("id-ID", options({ day: "numeric", weekday: "long" }));
const monthOnly = new Intl.DateTimeFormat("id-ID", options({}));

/** Menerima YYYY-MM-DD atau YYYY-MM. */
export function formatDate(date: string, weekday = false): string {
  if (date.length === 7) return monthOnly.format(new Date(`${date}-01T00:00:00Z`));
  return (weekday ? withWeekday : withDay).format(new Date(`${date}T00:00:00Z`));
}
