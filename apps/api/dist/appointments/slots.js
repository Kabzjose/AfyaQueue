export function dayRange(date) {
    const start = new Date(`${date}T00:00:00+03:00`);
    return { start, end: new Date(start.getTime() + 24 * 60 * 60_000) };
}
export function weekdayOf(date) {
    return new Date(`${date}T00:00:00Z`).getUTCDay();
}
export function toNairobiDate(time) {
    return new Date(time.getTime() + 3 * 60 * 60_000).toISOString().slice(0, 10);
}
export function buildSlots(date, schedules) {
    const { start } = dayRange(date);
    const slots = [];
    for (const s of schedules) {
        for (let m = s.startMinute; m + s.slotMinutes <= s.endMinute; m += s.slotMinutes) {
            slots.push(new Date(start.getTime() + m * 60_000));
        }
    }
    return slots.sort((a, b) => a.getTime() - b.getTime());
}
//# sourceMappingURL=slots.js.map