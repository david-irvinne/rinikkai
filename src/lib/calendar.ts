import type { JlptSession } from "./jlpt";

/** Unduh acara seharian penuh (.ics) untuk Google Calendar, Apple Calendar, atau Outlook. */
export function downloadJlptCalendar({ iso }: JlptSession) {
  const compact = (date: Date) => date.toISOString().slice(0, 10).replaceAll("-", "");
  const start = new Date(`${iso}T00:00:00Z`);
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, "");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rinikkai UGM//JLPT//ID",
    "BEGIN:VEVENT",
    `UID:jlpt-${iso}@rinikkai-ugm`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${compact(start)}`,
    `DTEND;VALUE=DATE:${compact(end)}`,
    "SUMMARY:JLPT",
    "DESCRIPTION:Cek lokasi dan jam tes di kartu ujianmu.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `jlpt-${iso}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
