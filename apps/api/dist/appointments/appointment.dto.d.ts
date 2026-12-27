export declare class DateQueryDto {
    date: string;
}
export declare class SlotsQueryDto extends DateQueryDto {
    staffId: string;
}
export declare class BookAppointmentDto {
    staffId: string;
    startsAt: string;
}
