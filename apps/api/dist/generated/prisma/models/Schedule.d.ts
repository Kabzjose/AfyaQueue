import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ScheduleModel = runtime.Types.Result.DefaultSelection<Prisma.$SchedulePayload>;
export type AggregateSchedule = {
    _count: ScheduleCountAggregateOutputType | null;
    _avg: ScheduleAvgAggregateOutputType | null;
    _sum: ScheduleSumAggregateOutputType | null;
    _min: ScheduleMinAggregateOutputType | null;
    _max: ScheduleMaxAggregateOutputType | null;
};
export type ScheduleAvgAggregateOutputType = {
    weekday: number | null;
    startMinute: number | null;
    endMinute: number | null;
    slotMinutes: number | null;
};
export type ScheduleSumAggregateOutputType = {
    weekday: number | null;
    startMinute: number | null;
    endMinute: number | null;
    slotMinutes: number | null;
};
export type ScheduleMinAggregateOutputType = {
    id: string | null;
    staffId: string | null;
    weekday: number | null;
    startMinute: number | null;
    endMinute: number | null;
    slotMinutes: number | null;
};
export type ScheduleMaxAggregateOutputType = {
    id: string | null;
    staffId: string | null;
    weekday: number | null;
    startMinute: number | null;
    endMinute: number | null;
    slotMinutes: number | null;
};
export type ScheduleCountAggregateOutputType = {
    id: number;
    staffId: number;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes: number;
    _all: number;
};
export type ScheduleAvgAggregateInputType = {
    weekday?: true;
    startMinute?: true;
    endMinute?: true;
    slotMinutes?: true;
};
export type ScheduleSumAggregateInputType = {
    weekday?: true;
    startMinute?: true;
    endMinute?: true;
    slotMinutes?: true;
};
export type ScheduleMinAggregateInputType = {
    id?: true;
    staffId?: true;
    weekday?: true;
    startMinute?: true;
    endMinute?: true;
    slotMinutes?: true;
};
export type ScheduleMaxAggregateInputType = {
    id?: true;
    staffId?: true;
    weekday?: true;
    startMinute?: true;
    endMinute?: true;
    slotMinutes?: true;
};
export type ScheduleCountAggregateInputType = {
    id?: true;
    staffId?: true;
    weekday?: true;
    startMinute?: true;
    endMinute?: true;
    slotMinutes?: true;
    _all?: true;
};
export type ScheduleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    cursor?: Prisma.ScheduleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ScheduleCountAggregateInputType;
    _avg?: ScheduleAvgAggregateInputType;
    _sum?: ScheduleSumAggregateInputType;
    _min?: ScheduleMinAggregateInputType;
    _max?: ScheduleMaxAggregateInputType;
};
export type GetScheduleAggregateType<T extends ScheduleAggregateArgs> = {
    [P in keyof T & keyof AggregateSchedule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSchedule[P]> : Prisma.GetScalarType<T[P], AggregateSchedule[P]>;
};
export type ScheduleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithAggregationInput | Prisma.ScheduleOrderByWithAggregationInput[];
    by: Prisma.ScheduleScalarFieldEnum[] | Prisma.ScheduleScalarFieldEnum;
    having?: Prisma.ScheduleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ScheduleCountAggregateInputType | true;
    _avg?: ScheduleAvgAggregateInputType;
    _sum?: ScheduleSumAggregateInputType;
    _min?: ScheduleMinAggregateInputType;
    _max?: ScheduleMaxAggregateInputType;
};
export type ScheduleGroupByOutputType = {
    id: string;
    staffId: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes: number;
    _count: ScheduleCountAggregateOutputType | null;
    _avg: ScheduleAvgAggregateOutputType | null;
    _sum: ScheduleSumAggregateOutputType | null;
    _min: ScheduleMinAggregateOutputType | null;
    _max: ScheduleMaxAggregateOutputType | null;
};
export type GetScheduleGroupByPayload<T extends ScheduleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ScheduleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ScheduleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ScheduleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ScheduleGroupByOutputType[P]>;
}>>;
export type ScheduleWhereInput = {
    AND?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    OR?: Prisma.ScheduleWhereInput[];
    NOT?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    id?: Prisma.StringFilter<"Schedule"> | string;
    staffId?: Prisma.StringFilter<"Schedule"> | string;
    weekday?: Prisma.IntFilter<"Schedule"> | number;
    startMinute?: Prisma.IntFilter<"Schedule"> | number;
    endMinute?: Prisma.IntFilter<"Schedule"> | number;
    slotMinutes?: Prisma.IntFilter<"Schedule"> | number;
    staff?: Prisma.XOR<Prisma.StaffScalarRelationFilter, Prisma.StaffWhereInput>;
};
export type ScheduleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
    staff?: Prisma.StaffOrderByWithRelationInput;
};
export type ScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    staffId_weekday_startMinute?: Prisma.ScheduleStaffIdWeekdayStartMinuteCompoundUniqueInput;
    AND?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    OR?: Prisma.ScheduleWhereInput[];
    NOT?: Prisma.ScheduleWhereInput | Prisma.ScheduleWhereInput[];
    staffId?: Prisma.StringFilter<"Schedule"> | string;
    weekday?: Prisma.IntFilter<"Schedule"> | number;
    startMinute?: Prisma.IntFilter<"Schedule"> | number;
    endMinute?: Prisma.IntFilter<"Schedule"> | number;
    slotMinutes?: Prisma.IntFilter<"Schedule"> | number;
    staff?: Prisma.XOR<Prisma.StaffScalarRelationFilter, Prisma.StaffWhereInput>;
}, "id" | "staffId_weekday_startMinute">;
export type ScheduleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
    _count?: Prisma.ScheduleCountOrderByAggregateInput;
    _avg?: Prisma.ScheduleAvgOrderByAggregateInput;
    _max?: Prisma.ScheduleMaxOrderByAggregateInput;
    _min?: Prisma.ScheduleMinOrderByAggregateInput;
    _sum?: Prisma.ScheduleSumOrderByAggregateInput;
};
export type ScheduleScalarWhereWithAggregatesInput = {
    AND?: Prisma.ScheduleScalarWhereWithAggregatesInput | Prisma.ScheduleScalarWhereWithAggregatesInput[];
    OR?: Prisma.ScheduleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ScheduleScalarWhereWithAggregatesInput | Prisma.ScheduleScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    staffId?: Prisma.StringWithAggregatesFilter<"Schedule"> | string;
    weekday?: Prisma.IntWithAggregatesFilter<"Schedule"> | number;
    startMinute?: Prisma.IntWithAggregatesFilter<"Schedule"> | number;
    endMinute?: Prisma.IntWithAggregatesFilter<"Schedule"> | number;
    slotMinutes?: Prisma.IntWithAggregatesFilter<"Schedule"> | number;
};
export type ScheduleCreateInput = {
    id?: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes?: number;
    staff: Prisma.StaffCreateNestedOneWithoutSchedulesInput;
};
export type ScheduleUncheckedCreateInput = {
    id?: string;
    staffId: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes?: number;
};
export type ScheduleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    staff?: Prisma.StaffUpdateOneRequiredWithoutSchedulesNestedInput;
};
export type ScheduleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ScheduleCreateManyInput = {
    id?: string;
    staffId: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes?: number;
};
export type ScheduleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ScheduleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ScheduleListRelationFilter = {
    every?: Prisma.ScheduleWhereInput;
    some?: Prisma.ScheduleWhereInput;
    none?: Prisma.ScheduleWhereInput;
};
export type ScheduleOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ScheduleStaffIdWeekdayStartMinuteCompoundUniqueInput = {
    staffId: string;
    weekday: number;
    startMinute: number;
};
export type ScheduleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
};
export type ScheduleAvgOrderByAggregateInput = {
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
};
export type ScheduleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
};
export type ScheduleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
};
export type ScheduleSumOrderByAggregateInput = {
    weekday?: Prisma.SortOrder;
    startMinute?: Prisma.SortOrder;
    endMinute?: Prisma.SortOrder;
    slotMinutes?: Prisma.SortOrder;
};
export type ScheduleCreateNestedManyWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutStaffInput, Prisma.ScheduleUncheckedCreateWithoutStaffInput> | Prisma.ScheduleCreateWithoutStaffInput[] | Prisma.ScheduleUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutStaffInput | Prisma.ScheduleCreateOrConnectWithoutStaffInput[];
    createMany?: Prisma.ScheduleCreateManyStaffInputEnvelope;
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
};
export type ScheduleUncheckedCreateNestedManyWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutStaffInput, Prisma.ScheduleUncheckedCreateWithoutStaffInput> | Prisma.ScheduleCreateWithoutStaffInput[] | Prisma.ScheduleUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutStaffInput | Prisma.ScheduleCreateOrConnectWithoutStaffInput[];
    createMany?: Prisma.ScheduleCreateManyStaffInputEnvelope;
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
};
export type ScheduleUpdateManyWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutStaffInput, Prisma.ScheduleUncheckedCreateWithoutStaffInput> | Prisma.ScheduleCreateWithoutStaffInput[] | Prisma.ScheduleUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutStaffInput | Prisma.ScheduleCreateOrConnectWithoutStaffInput[];
    upsert?: Prisma.ScheduleUpsertWithWhereUniqueWithoutStaffInput | Prisma.ScheduleUpsertWithWhereUniqueWithoutStaffInput[];
    createMany?: Prisma.ScheduleCreateManyStaffInputEnvelope;
    set?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    disconnect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    delete?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    update?: Prisma.ScheduleUpdateWithWhereUniqueWithoutStaffInput | Prisma.ScheduleUpdateWithWhereUniqueWithoutStaffInput[];
    updateMany?: Prisma.ScheduleUpdateManyWithWhereWithoutStaffInput | Prisma.ScheduleUpdateManyWithWhereWithoutStaffInput[];
    deleteMany?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
};
export type ScheduleUncheckedUpdateManyWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.ScheduleCreateWithoutStaffInput, Prisma.ScheduleUncheckedCreateWithoutStaffInput> | Prisma.ScheduleCreateWithoutStaffInput[] | Prisma.ScheduleUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.ScheduleCreateOrConnectWithoutStaffInput | Prisma.ScheduleCreateOrConnectWithoutStaffInput[];
    upsert?: Prisma.ScheduleUpsertWithWhereUniqueWithoutStaffInput | Prisma.ScheduleUpsertWithWhereUniqueWithoutStaffInput[];
    createMany?: Prisma.ScheduleCreateManyStaffInputEnvelope;
    set?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    disconnect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    delete?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    connect?: Prisma.ScheduleWhereUniqueInput | Prisma.ScheduleWhereUniqueInput[];
    update?: Prisma.ScheduleUpdateWithWhereUniqueWithoutStaffInput | Prisma.ScheduleUpdateWithWhereUniqueWithoutStaffInput[];
    updateMany?: Prisma.ScheduleUpdateManyWithWhereWithoutStaffInput | Prisma.ScheduleUpdateManyWithWhereWithoutStaffInput[];
    deleteMany?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type ScheduleCreateWithoutStaffInput = {
    id?: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes?: number;
};
export type ScheduleUncheckedCreateWithoutStaffInput = {
    id?: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes?: number;
};
export type ScheduleCreateOrConnectWithoutStaffInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.ScheduleCreateWithoutStaffInput, Prisma.ScheduleUncheckedCreateWithoutStaffInput>;
};
export type ScheduleCreateManyStaffInputEnvelope = {
    data: Prisma.ScheduleCreateManyStaffInput | Prisma.ScheduleCreateManyStaffInput[];
    skipDuplicates?: boolean;
};
export type ScheduleUpsertWithWhereUniqueWithoutStaffInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    update: Prisma.XOR<Prisma.ScheduleUpdateWithoutStaffInput, Prisma.ScheduleUncheckedUpdateWithoutStaffInput>;
    create: Prisma.XOR<Prisma.ScheduleCreateWithoutStaffInput, Prisma.ScheduleUncheckedCreateWithoutStaffInput>;
};
export type ScheduleUpdateWithWhereUniqueWithoutStaffInput = {
    where: Prisma.ScheduleWhereUniqueInput;
    data: Prisma.XOR<Prisma.ScheduleUpdateWithoutStaffInput, Prisma.ScheduleUncheckedUpdateWithoutStaffInput>;
};
export type ScheduleUpdateManyWithWhereWithoutStaffInput = {
    where: Prisma.ScheduleScalarWhereInput;
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyWithoutStaffInput>;
};
export type ScheduleScalarWhereInput = {
    AND?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
    OR?: Prisma.ScheduleScalarWhereInput[];
    NOT?: Prisma.ScheduleScalarWhereInput | Prisma.ScheduleScalarWhereInput[];
    id?: Prisma.StringFilter<"Schedule"> | string;
    staffId?: Prisma.StringFilter<"Schedule"> | string;
    weekday?: Prisma.IntFilter<"Schedule"> | number;
    startMinute?: Prisma.IntFilter<"Schedule"> | number;
    endMinute?: Prisma.IntFilter<"Schedule"> | number;
    slotMinutes?: Prisma.IntFilter<"Schedule"> | number;
};
export type ScheduleCreateManyStaffInput = {
    id?: string;
    weekday: number;
    startMinute: number;
    endMinute: number;
    slotMinutes?: number;
};
export type ScheduleUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ScheduleUncheckedUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ScheduleUncheckedUpdateManyWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    weekday?: Prisma.IntFieldUpdateOperationsInput | number;
    startMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    endMinute?: Prisma.IntFieldUpdateOperationsInput | number;
    slotMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type ScheduleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    staffId?: boolean;
    weekday?: boolean;
    startMinute?: boolean;
    endMinute?: boolean;
    slotMinutes?: boolean;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["schedule"]>;
export type ScheduleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    staffId?: boolean;
    weekday?: boolean;
    startMinute?: boolean;
    endMinute?: boolean;
    slotMinutes?: boolean;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["schedule"]>;
export type ScheduleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    staffId?: boolean;
    weekday?: boolean;
    startMinute?: boolean;
    endMinute?: boolean;
    slotMinutes?: boolean;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["schedule"]>;
export type ScheduleSelectScalar = {
    id?: boolean;
    staffId?: boolean;
    weekday?: boolean;
    startMinute?: boolean;
    endMinute?: boolean;
    slotMinutes?: boolean;
};
export type ScheduleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "staffId" | "weekday" | "startMinute" | "endMinute" | "slotMinutes", ExtArgs["result"]["schedule"]>;
export type ScheduleInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
};
export type ScheduleIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
};
export type ScheduleIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
};
export type $SchedulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Schedule";
    objects: {
        staff: Prisma.$StaffPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        staffId: string;
        weekday: number;
        startMinute: number;
        endMinute: number;
        slotMinutes: number;
    }, ExtArgs["result"]["schedule"]>;
    composites: {};
};
export type ScheduleGetPayload<S extends boolean | null | undefined | ScheduleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SchedulePayload, S>;
export type ScheduleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ScheduleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ScheduleCountAggregateInputType | true;
};
export interface ScheduleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Schedule'];
        meta: {
            name: 'Schedule';
        };
    };
    findUnique<T extends ScheduleFindUniqueArgs>(args: Prisma.SelectSubset<T, ScheduleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ScheduleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ScheduleFindFirstArgs>(args?: Prisma.SelectSubset<T, ScheduleFindFirstArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ScheduleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ScheduleFindManyArgs>(args?: Prisma.SelectSubset<T, ScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ScheduleCreateArgs>(args: Prisma.SelectSubset<T, ScheduleCreateArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ScheduleCreateManyArgs>(args?: Prisma.SelectSubset<T, ScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ScheduleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ScheduleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ScheduleDeleteArgs>(args: Prisma.SelectSubset<T, ScheduleDeleteArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ScheduleUpdateArgs>(args: Prisma.SelectSubset<T, ScheduleUpdateArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ScheduleDeleteManyArgs>(args?: Prisma.SelectSubset<T, ScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ScheduleUpdateManyArgs>(args: Prisma.SelectSubset<T, ScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ScheduleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ScheduleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ScheduleUpsertArgs>(args: Prisma.SelectSubset<T, ScheduleUpsertArgs<ExtArgs>>): Prisma.Prisma__ScheduleClient<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ScheduleCountArgs>(args?: Prisma.Subset<T, ScheduleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ScheduleCountAggregateOutputType> : number>;
    aggregate<T extends ScheduleAggregateArgs>(args: Prisma.Subset<T, ScheduleAggregateArgs>): Prisma.PrismaPromise<GetScheduleAggregateType<T>>;
    groupBy<T extends ScheduleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ScheduleGroupByArgs['orderBy'];
    } : {
        orderBy?: ScheduleGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ScheduleFieldRefs;
}
export interface Prisma__ScheduleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    staff<T extends Prisma.StaffDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffDefaultArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ScheduleFieldRefs {
    readonly id: Prisma.FieldRef<"Schedule", 'String'>;
    readonly staffId: Prisma.FieldRef<"Schedule", 'String'>;
    readonly weekday: Prisma.FieldRef<"Schedule", 'Int'>;
    readonly startMinute: Prisma.FieldRef<"Schedule", 'Int'>;
    readonly endMinute: Prisma.FieldRef<"Schedule", 'Int'>;
    readonly slotMinutes: Prisma.FieldRef<"Schedule", 'Int'>;
}
export type ScheduleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where: Prisma.ScheduleWhereUniqueInput;
};
export type ScheduleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where: Prisma.ScheduleWhereUniqueInput;
};
export type ScheduleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    cursor?: Prisma.ScheduleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ScheduleScalarFieldEnum | Prisma.ScheduleScalarFieldEnum[];
};
export type ScheduleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    cursor?: Prisma.ScheduleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ScheduleScalarFieldEnum | Prisma.ScheduleScalarFieldEnum[];
};
export type ScheduleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where?: Prisma.ScheduleWhereInput;
    orderBy?: Prisma.ScheduleOrderByWithRelationInput | Prisma.ScheduleOrderByWithRelationInput[];
    cursor?: Prisma.ScheduleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ScheduleScalarFieldEnum | Prisma.ScheduleScalarFieldEnum[];
};
export type ScheduleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ScheduleCreateInput, Prisma.ScheduleUncheckedCreateInput>;
};
export type ScheduleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ScheduleCreateManyInput | Prisma.ScheduleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ScheduleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    data: Prisma.ScheduleCreateManyInput | Prisma.ScheduleCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ScheduleIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ScheduleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ScheduleUpdateInput, Prisma.ScheduleUncheckedUpdateInput>;
    where: Prisma.ScheduleWhereUniqueInput;
};
export type ScheduleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyInput>;
    where?: Prisma.ScheduleWhereInput;
    limit?: number;
};
export type ScheduleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ScheduleUpdateManyMutationInput, Prisma.ScheduleUncheckedUpdateManyInput>;
    where?: Prisma.ScheduleWhereInput;
    limit?: number;
    include?: Prisma.ScheduleIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ScheduleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where: Prisma.ScheduleWhereUniqueInput;
    create: Prisma.XOR<Prisma.ScheduleCreateInput, Prisma.ScheduleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ScheduleUpdateInput, Prisma.ScheduleUncheckedUpdateInput>;
};
export type ScheduleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
    where: Prisma.ScheduleWhereUniqueInput;
};
export type ScheduleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ScheduleWhereInput;
    limit?: number;
};
export type ScheduleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ScheduleSelect<ExtArgs> | null;
    omit?: Prisma.ScheduleOmit<ExtArgs> | null;
    include?: Prisma.ScheduleInclude<ExtArgs> | null;
};
