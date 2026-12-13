const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

function monthIndex(text: string, now: Date): number {
  if (text === 'Present') return now.getFullYear() * 12 + now.getMonth();
  const [month, year] = text.split(' ');
  const m = MONTHS.indexOf(month);
  if (m < 0 || !/^\d{4}$/.test(year)) throw new Error(`Bad date in experience period: "${text}"`);
  return Number(year) * 12 + m;
}

/** period รูปแบบ "Mar 2024 – Jun 2026" หรือ "Oct 2026 – Present"; ผิดรูปแบบให้ build ล้ม */
export function periodSpan(period: string, now = new Date()) {
  const [from, to] = period.split(' – ');
  const start = monthIndex(from, now);
  const months = monthIndex(to ?? '', now) - start;
  if (months <= 0) throw new Error(`Experience period ends before it starts: "${period}"`);
  return { months, startYear: Math.floor(start / 12) };
}
