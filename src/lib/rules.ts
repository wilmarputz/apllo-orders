import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import tz from "dayjs/plugin/timezone";

dayjs.extend(utc as any);
dayjs.extend(tz as any);

const TZ = process.env.TZ || "Europe/Lisbon";

export function toLisbon(iso: string) {
  return dayjs.tz(iso, TZ);
}

/** Converte "YYYY-MM-DD" (ou ISO qualquer) para ISO às ~meio da janela no TZ */
export function normalizeDeliveryISO(input: string): string {
  const { start, end } = getWindow();
  const mid = midpointTime(start, end); // "HH:mm"

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(input.trim());
  const base = dateOnly ? `${input}T${mid}:00` : input;

  return dayjs.tz(base, TZ).toDate().toISOString();
}

function getAllowedMunicipalities(): Set<string> {
  const raw = process.env.ALLOWED_MUNICIPALITIES || "Lisboa,Cascais";
  return new Set(raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean));
}
export function isAllowedMunicipality(m: string): boolean {
  return getAllowedMunicipalities().has(m.trim().toLowerCase());
}

function getAllowedWeekdays(): Set<number> {
  const raw = process.env.DELIVERY_DAYS || "2,4,6"; // Terça=2, Quinta=4, Sábado=6 (dayjs)
  return new Set(raw.split(",").map((s) => parseInt(s.trim(), 10)).filter((n) => !Number.isNaN(n)));
}

function getWindow() {
  const start = (process.env.DELIVERY_START || "14:00").trim();
  const end = (process.env.DELIVERY_END || "19:00").trim();
  return { start, end };
}

function hhmmToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map((n) => parseInt(n, 10));
  return (h || 0) * 60 + (m || 0);
}
function minutesToHHMM(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}`;
}
function midpointTime(start: string, end: string): string {
  const a = hhmmToMinutes(start);
  const b = hhmmToMinutes(end);
  return minutesToHHMM(Math.floor((a + b) / 2));
}

export function isAllowedWeekdayISO(iso: string): boolean {
  const d = toLisbon(iso);
  const weekday = d.day(); // 0=Dom .. 6=Sáb
  return getAllowedWeekdays().has(weekday);
}

export function isWithinWindowISO(iso: string): boolean {
  const d = toLisbon(iso);
  const minutes = d.hour() * 60 + d.minute();
  const { start, end } = getWindow();
  const startMin = hhmmToMinutes(start);
  const endMin = hhmmToMinutes(end);
  return minutes >= startMin && minutes <= endMin;
}

export function isAtLeastHoursAheadISO(iso: string): boolean {
  const min = parseInt(process.env.MIN_LEAD_HOURS || "24", 10);
  const now = dayjs().tz(TZ); // ✅ correto
  const target = toLisbon(iso);
  return target.diff(now, "hour") >= min;
}

export function meetsMinQty(totalQty: number): boolean {
  const min = parseInt(process.env.MIN_ORDER_QTY || "5", 10);
  return totalQty >= min;
}
