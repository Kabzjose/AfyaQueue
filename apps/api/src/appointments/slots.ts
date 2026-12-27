// Kenya is UTC+3 all year (no daylight saving)
export function dayRange(date: string) {
  const start = new Date(`${date}T00:00:00+03:00`);
  return { start, end: new Date(start.getTime() + 24 * 60 * 60_000) };
}

export function weekdayOf(date: string) {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

export function toNairobiDate(time: Date) {
  return new Date(time.getTime() + 3 * 60 * 60_000).toISOString().slice(0, 10);
}

export function buildSlots(
  date: string,
  schedules: { startMinute: number; endMinute: number; slotMinutes: number }[],
) {
  const { start } = dayRange(date);
  const slots: Date[] = [];
  for (const s of schedules) {
    for (let m = s.startMinute; m + s.slotMinutes <= s.endMinute; m += s.slotMinutes) {
      slots.push(new Date(start.getTime() + m * 60_000));
    }
  }
  return slots.sort((a, b) => a.getTime() - b.getTime());
}