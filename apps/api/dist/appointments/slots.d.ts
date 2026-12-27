export declare function dayRange(date: string): {
    start: Date;
    end: Date;
};
export declare function weekdayOf(date: string): number;
export declare function toNairobiDate(time: Date): string;
export declare function buildSlots(date: string, schedules: {
    startMinute: number;
    endMinute: number;
    slotMinutes: number;
}[]): Date[];
