import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StaffModel = runtime.Types.Result.DefaultSelection<Prisma.$StaffPayload>;
export type AggregateStaff = {
    _count: StaffCountAggregateOutputType | null;
    _min: StaffMinAggregateOutputType | null;
    _max: StaffMaxAggregateOutputType | null;
};
export type StaffMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    facilityId: string | null;
    fullName: string | null;
    title: string | null;
    isActive: boolean | null;
};
export type StaffMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    facilityId: string | null;
    fullName: string | null;
    title: string | null;
    isActive: boolean | null;
};
export type StaffCountAggregateOutputType = {
    id: number;
    userId: number;
    facilityId: number;
    fullName: number;
    title: number;
    isActive: number;
    _all: number;
};
export type StaffMinAggregateInputType = {
    id?: true;
    userId?: true;
    facilityId?: true;
    fullName?: true;
    title?: true;
    isActive?: true;
};
export type StaffMaxAggregateInputType = {
    id?: true;
    userId?: true;
    facilityId?: true;
    fullName?: true;
    title?: true;
    isActive?: true;
};
export type StaffCountAggregateInputType = {
    id?: true;
    userId?: true;
    facilityId?: true;
    fullName?: true;
    title?: true;
    isActive?: true;
    _all?: true;
};
export type StaffAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffWhereInput;
    orderBy?: Prisma.StaffOrderByWithRelationInput | Prisma.StaffOrderByWithRelationInput[];
    cursor?: Prisma.StaffWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StaffCountAggregateInputType;
    _min?: StaffMinAggregateInputType;
    _max?: StaffMaxAggregateInputType;
};
export type GetStaffAggregateType<T extends StaffAggregateArgs> = {
    [P in keyof T & keyof AggregateStaff]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStaff[P]> : Prisma.GetScalarType<T[P], AggregateStaff[P]>;
};
export type StaffGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffWhereInput;
    orderBy?: Prisma.StaffOrderByWithAggregationInput | Prisma.StaffOrderByWithAggregationInput[];
    by: Prisma.StaffScalarFieldEnum[] | Prisma.StaffScalarFieldEnum;
    having?: Prisma.StaffScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StaffCountAggregateInputType | true;
    _min?: StaffMinAggregateInputType;
    _max?: StaffMaxAggregateInputType;
};
export type StaffGroupByOutputType = {
    id: string;
    userId: string;
    facilityId: string;
    fullName: string;
    title: string | null;
    isActive: boolean;
    _count: StaffCountAggregateOutputType | null;
    _min: StaffMinAggregateOutputType | null;
    _max: StaffMaxAggregateOutputType | null;
};
export type GetStaffGroupByPayload<T extends StaffGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StaffGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StaffGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StaffGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StaffGroupByOutputType[P]>;
}>>;
export type StaffWhereInput = {
    AND?: Prisma.StaffWhereInput | Prisma.StaffWhereInput[];
    OR?: Prisma.StaffWhereInput[];
    NOT?: Prisma.StaffWhereInput | Prisma.StaffWhereInput[];
    id?: Prisma.StringFilter<"Staff"> | string;
    userId?: Prisma.StringFilter<"Staff"> | string;
    facilityId?: Prisma.StringFilter<"Staff"> | string;
    fullName?: Prisma.StringFilter<"Staff"> | string;
    title?: Prisma.StringNullableFilter<"Staff"> | string | null;
    isActive?: Prisma.BoolFilter<"Staff"> | boolean;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    facility?: Prisma.XOR<Prisma.FacilityScalarRelationFilter, Prisma.FacilityWhereInput>;
    schedules?: Prisma.ScheduleListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
};
export type StaffOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    title?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    facility?: Prisma.FacilityOrderByWithRelationInput;
    schedules?: Prisma.ScheduleOrderByRelationAggregateInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
};
export type StaffWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId?: string;
    AND?: Prisma.StaffWhereInput | Prisma.StaffWhereInput[];
    OR?: Prisma.StaffWhereInput[];
    NOT?: Prisma.StaffWhereInput | Prisma.StaffWhereInput[];
    facilityId?: Prisma.StringFilter<"Staff"> | string;
    fullName?: Prisma.StringFilter<"Staff"> | string;
    title?: Prisma.StringNullableFilter<"Staff"> | string | null;
    isActive?: Prisma.BoolFilter<"Staff"> | boolean;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    facility?: Prisma.XOR<Prisma.FacilityScalarRelationFilter, Prisma.FacilityWhereInput>;
    schedules?: Prisma.ScheduleListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
}, "id" | "userId">;
export type StaffOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    title?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    _count?: Prisma.StaffCountOrderByAggregateInput;
    _max?: Prisma.StaffMaxOrderByAggregateInput;
    _min?: Prisma.StaffMinOrderByAggregateInput;
};
export type StaffScalarWhereWithAggregatesInput = {
    AND?: Prisma.StaffScalarWhereWithAggregatesInput | Prisma.StaffScalarWhereWithAggregatesInput[];
    OR?: Prisma.StaffScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StaffScalarWhereWithAggregatesInput | Prisma.StaffScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Staff"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"Staff"> | string;
    facilityId?: Prisma.StringWithAggregatesFilter<"Staff"> | string;
    fullName?: Prisma.StringWithAggregatesFilter<"Staff"> | string;
    title?: Prisma.StringNullableWithAggregatesFilter<"Staff"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"Staff"> | boolean;
};
export type StaffCreateInput = {
    id?: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    user: Prisma.UserCreateNestedOneWithoutStaffInput;
    facility: Prisma.FacilityCreateNestedOneWithoutStaffInput;
    schedules?: Prisma.ScheduleCreateNestedManyWithoutStaffInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutStaffInput;
};
export type StaffUncheckedCreateInput = {
    id?: string;
    userId: string;
    facilityId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    schedules?: Prisma.ScheduleUncheckedCreateNestedManyWithoutStaffInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutStaffInput;
};
export type StaffUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    user?: Prisma.UserUpdateOneRequiredWithoutStaffNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutStaffNestedInput;
    schedules?: Prisma.ScheduleUpdateManyWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutStaffNestedInput;
};
export type StaffUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    schedules?: Prisma.ScheduleUncheckedUpdateManyWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutStaffNestedInput;
};
export type StaffCreateManyInput = {
    id?: string;
    userId: string;
    facilityId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
};
export type StaffUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StaffUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StaffNullableScalarRelationFilter = {
    is?: Prisma.StaffWhereInput | null;
    isNot?: Prisma.StaffWhereInput | null;
};
export type StaffListRelationFilter = {
    every?: Prisma.StaffWhereInput;
    some?: Prisma.StaffWhereInput;
    none?: Prisma.StaffWhereInput;
};
export type StaffOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StaffCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
};
export type StaffMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
};
export type StaffMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
};
export type StaffScalarRelationFilter = {
    is?: Prisma.StaffWhereInput;
    isNot?: Prisma.StaffWhereInput;
};
export type StaffCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutUserInput, Prisma.StaffUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutUserInput;
    connect?: Prisma.StaffWhereUniqueInput;
};
export type StaffUncheckedCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutUserInput, Prisma.StaffUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutUserInput;
    connect?: Prisma.StaffWhereUniqueInput;
};
export type StaffUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutUserInput, Prisma.StaffUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutUserInput;
    upsert?: Prisma.StaffUpsertWithoutUserInput;
    disconnect?: Prisma.StaffWhereInput | boolean;
    delete?: Prisma.StaffWhereInput | boolean;
    connect?: Prisma.StaffWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffUpdateToOneWithWhereWithoutUserInput, Prisma.StaffUpdateWithoutUserInput>, Prisma.StaffUncheckedUpdateWithoutUserInput>;
};
export type StaffUncheckedUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutUserInput, Prisma.StaffUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutUserInput;
    upsert?: Prisma.StaffUpsertWithoutUserInput;
    disconnect?: Prisma.StaffWhereInput | boolean;
    delete?: Prisma.StaffWhereInput | boolean;
    connect?: Prisma.StaffWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffUpdateToOneWithWhereWithoutUserInput, Prisma.StaffUpdateWithoutUserInput>, Prisma.StaffUncheckedUpdateWithoutUserInput>;
};
export type StaffCreateNestedManyWithoutFacilityInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutFacilityInput, Prisma.StaffUncheckedCreateWithoutFacilityInput> | Prisma.StaffCreateWithoutFacilityInput[] | Prisma.StaffUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutFacilityInput | Prisma.StaffCreateOrConnectWithoutFacilityInput[];
    createMany?: Prisma.StaffCreateManyFacilityInputEnvelope;
    connect?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
};
export type StaffUncheckedCreateNestedManyWithoutFacilityInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutFacilityInput, Prisma.StaffUncheckedCreateWithoutFacilityInput> | Prisma.StaffCreateWithoutFacilityInput[] | Prisma.StaffUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutFacilityInput | Prisma.StaffCreateOrConnectWithoutFacilityInput[];
    createMany?: Prisma.StaffCreateManyFacilityInputEnvelope;
    connect?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
};
export type StaffUpdateManyWithoutFacilityNestedInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutFacilityInput, Prisma.StaffUncheckedCreateWithoutFacilityInput> | Prisma.StaffCreateWithoutFacilityInput[] | Prisma.StaffUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutFacilityInput | Prisma.StaffCreateOrConnectWithoutFacilityInput[];
    upsert?: Prisma.StaffUpsertWithWhereUniqueWithoutFacilityInput | Prisma.StaffUpsertWithWhereUniqueWithoutFacilityInput[];
    createMany?: Prisma.StaffCreateManyFacilityInputEnvelope;
    set?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    disconnect?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    delete?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    connect?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    update?: Prisma.StaffUpdateWithWhereUniqueWithoutFacilityInput | Prisma.StaffUpdateWithWhereUniqueWithoutFacilityInput[];
    updateMany?: Prisma.StaffUpdateManyWithWhereWithoutFacilityInput | Prisma.StaffUpdateManyWithWhereWithoutFacilityInput[];
    deleteMany?: Prisma.StaffScalarWhereInput | Prisma.StaffScalarWhereInput[];
};
export type StaffUncheckedUpdateManyWithoutFacilityNestedInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutFacilityInput, Prisma.StaffUncheckedCreateWithoutFacilityInput> | Prisma.StaffCreateWithoutFacilityInput[] | Prisma.StaffUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutFacilityInput | Prisma.StaffCreateOrConnectWithoutFacilityInput[];
    upsert?: Prisma.StaffUpsertWithWhereUniqueWithoutFacilityInput | Prisma.StaffUpsertWithWhereUniqueWithoutFacilityInput[];
    createMany?: Prisma.StaffCreateManyFacilityInputEnvelope;
    set?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    disconnect?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    delete?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    connect?: Prisma.StaffWhereUniqueInput | Prisma.StaffWhereUniqueInput[];
    update?: Prisma.StaffUpdateWithWhereUniqueWithoutFacilityInput | Prisma.StaffUpdateWithWhereUniqueWithoutFacilityInput[];
    updateMany?: Prisma.StaffUpdateManyWithWhereWithoutFacilityInput | Prisma.StaffUpdateManyWithWhereWithoutFacilityInput[];
    deleteMany?: Prisma.StaffScalarWhereInput | Prisma.StaffScalarWhereInput[];
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type StaffCreateNestedOneWithoutSchedulesInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutSchedulesInput, Prisma.StaffUncheckedCreateWithoutSchedulesInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutSchedulesInput;
    connect?: Prisma.StaffWhereUniqueInput;
};
export type StaffUpdateOneRequiredWithoutSchedulesNestedInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutSchedulesInput, Prisma.StaffUncheckedCreateWithoutSchedulesInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutSchedulesInput;
    upsert?: Prisma.StaffUpsertWithoutSchedulesInput;
    connect?: Prisma.StaffWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffUpdateToOneWithWhereWithoutSchedulesInput, Prisma.StaffUpdateWithoutSchedulesInput>, Prisma.StaffUncheckedUpdateWithoutSchedulesInput>;
};
export type StaffCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutAppointmentsInput, Prisma.StaffUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.StaffWhereUniqueInput;
};
export type StaffUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.StaffCreateWithoutAppointmentsInput, Prisma.StaffUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.StaffCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.StaffUpsertWithoutAppointmentsInput;
    connect?: Prisma.StaffWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StaffUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.StaffUpdateWithoutAppointmentsInput>, Prisma.StaffUncheckedUpdateWithoutAppointmentsInput>;
};
export type StaffCreateWithoutUserInput = {
    id?: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    facility: Prisma.FacilityCreateNestedOneWithoutStaffInput;
    schedules?: Prisma.ScheduleCreateNestedManyWithoutStaffInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutStaffInput;
};
export type StaffUncheckedCreateWithoutUserInput = {
    id?: string;
    facilityId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    schedules?: Prisma.ScheduleUncheckedCreateNestedManyWithoutStaffInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutStaffInput;
};
export type StaffCreateOrConnectWithoutUserInput = {
    where: Prisma.StaffWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffCreateWithoutUserInput, Prisma.StaffUncheckedCreateWithoutUserInput>;
};
export type StaffUpsertWithoutUserInput = {
    update: Prisma.XOR<Prisma.StaffUpdateWithoutUserInput, Prisma.StaffUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.StaffCreateWithoutUserInput, Prisma.StaffUncheckedCreateWithoutUserInput>;
    where?: Prisma.StaffWhereInput;
};
export type StaffUpdateToOneWithWhereWithoutUserInput = {
    where?: Prisma.StaffWhereInput;
    data: Prisma.XOR<Prisma.StaffUpdateWithoutUserInput, Prisma.StaffUncheckedUpdateWithoutUserInput>;
};
export type StaffUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutStaffNestedInput;
    schedules?: Prisma.ScheduleUpdateManyWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutStaffNestedInput;
};
export type StaffUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    schedules?: Prisma.ScheduleUncheckedUpdateManyWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutStaffNestedInput;
};
export type StaffCreateWithoutFacilityInput = {
    id?: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    user: Prisma.UserCreateNestedOneWithoutStaffInput;
    schedules?: Prisma.ScheduleCreateNestedManyWithoutStaffInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutStaffInput;
};
export type StaffUncheckedCreateWithoutFacilityInput = {
    id?: string;
    userId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    schedules?: Prisma.ScheduleUncheckedCreateNestedManyWithoutStaffInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutStaffInput;
};
export type StaffCreateOrConnectWithoutFacilityInput = {
    where: Prisma.StaffWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffCreateWithoutFacilityInput, Prisma.StaffUncheckedCreateWithoutFacilityInput>;
};
export type StaffCreateManyFacilityInputEnvelope = {
    data: Prisma.StaffCreateManyFacilityInput | Prisma.StaffCreateManyFacilityInput[];
    skipDuplicates?: boolean;
};
export type StaffUpsertWithWhereUniqueWithoutFacilityInput = {
    where: Prisma.StaffWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffUpdateWithoutFacilityInput, Prisma.StaffUncheckedUpdateWithoutFacilityInput>;
    create: Prisma.XOR<Prisma.StaffCreateWithoutFacilityInput, Prisma.StaffUncheckedCreateWithoutFacilityInput>;
};
export type StaffUpdateWithWhereUniqueWithoutFacilityInput = {
    where: Prisma.StaffWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffUpdateWithoutFacilityInput, Prisma.StaffUncheckedUpdateWithoutFacilityInput>;
};
export type StaffUpdateManyWithWhereWithoutFacilityInput = {
    where: Prisma.StaffScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffUpdateManyMutationInput, Prisma.StaffUncheckedUpdateManyWithoutFacilityInput>;
};
export type StaffScalarWhereInput = {
    AND?: Prisma.StaffScalarWhereInput | Prisma.StaffScalarWhereInput[];
    OR?: Prisma.StaffScalarWhereInput[];
    NOT?: Prisma.StaffScalarWhereInput | Prisma.StaffScalarWhereInput[];
    id?: Prisma.StringFilter<"Staff"> | string;
    userId?: Prisma.StringFilter<"Staff"> | string;
    facilityId?: Prisma.StringFilter<"Staff"> | string;
    fullName?: Prisma.StringFilter<"Staff"> | string;
    title?: Prisma.StringNullableFilter<"Staff"> | string | null;
    isActive?: Prisma.BoolFilter<"Staff"> | boolean;
};
export type StaffCreateWithoutSchedulesInput = {
    id?: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    user: Prisma.UserCreateNestedOneWithoutStaffInput;
    facility: Prisma.FacilityCreateNestedOneWithoutStaffInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutStaffInput;
};
export type StaffUncheckedCreateWithoutSchedulesInput = {
    id?: string;
    userId: string;
    facilityId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutStaffInput;
};
export type StaffCreateOrConnectWithoutSchedulesInput = {
    where: Prisma.StaffWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffCreateWithoutSchedulesInput, Prisma.StaffUncheckedCreateWithoutSchedulesInput>;
};
export type StaffUpsertWithoutSchedulesInput = {
    update: Prisma.XOR<Prisma.StaffUpdateWithoutSchedulesInput, Prisma.StaffUncheckedUpdateWithoutSchedulesInput>;
    create: Prisma.XOR<Prisma.StaffCreateWithoutSchedulesInput, Prisma.StaffUncheckedCreateWithoutSchedulesInput>;
    where?: Prisma.StaffWhereInput;
};
export type StaffUpdateToOneWithWhereWithoutSchedulesInput = {
    where?: Prisma.StaffWhereInput;
    data: Prisma.XOR<Prisma.StaffUpdateWithoutSchedulesInput, Prisma.StaffUncheckedUpdateWithoutSchedulesInput>;
};
export type StaffUpdateWithoutSchedulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    user?: Prisma.UserUpdateOneRequiredWithoutStaffNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutStaffNestedInput;
};
export type StaffUncheckedUpdateWithoutSchedulesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutStaffNestedInput;
};
export type StaffCreateWithoutAppointmentsInput = {
    id?: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    user: Prisma.UserCreateNestedOneWithoutStaffInput;
    facility: Prisma.FacilityCreateNestedOneWithoutStaffInput;
    schedules?: Prisma.ScheduleCreateNestedManyWithoutStaffInput;
};
export type StaffUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    userId: string;
    facilityId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
    schedules?: Prisma.ScheduleUncheckedCreateNestedManyWithoutStaffInput;
};
export type StaffCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.StaffWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffCreateWithoutAppointmentsInput, Prisma.StaffUncheckedCreateWithoutAppointmentsInput>;
};
export type StaffUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.StaffUpdateWithoutAppointmentsInput, Prisma.StaffUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.StaffCreateWithoutAppointmentsInput, Prisma.StaffUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.StaffWhereInput;
};
export type StaffUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.StaffWhereInput;
    data: Prisma.XOR<Prisma.StaffUpdateWithoutAppointmentsInput, Prisma.StaffUncheckedUpdateWithoutAppointmentsInput>;
};
export type StaffUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    user?: Prisma.UserUpdateOneRequiredWithoutStaffNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutStaffNestedInput;
    schedules?: Prisma.ScheduleUpdateManyWithoutStaffNestedInput;
};
export type StaffUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    schedules?: Prisma.ScheduleUncheckedUpdateManyWithoutStaffNestedInput;
};
export type StaffCreateManyFacilityInput = {
    id?: string;
    userId: string;
    fullName: string;
    title?: string | null;
    isActive?: boolean;
};
export type StaffUpdateWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    user?: Prisma.UserUpdateOneRequiredWithoutStaffNestedInput;
    schedules?: Prisma.ScheduleUpdateManyWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutStaffNestedInput;
};
export type StaffUncheckedUpdateWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    schedules?: Prisma.ScheduleUncheckedUpdateManyWithoutStaffNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutStaffNestedInput;
};
export type StaffUncheckedUpdateManyWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type StaffCountOutputType = {
    schedules: number;
    appointments: number;
};
export type StaffCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    schedules?: boolean | StaffCountOutputTypeCountSchedulesArgs;
    appointments?: boolean | StaffCountOutputTypeCountAppointmentsArgs;
};
export type StaffCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffCountOutputTypeSelect<ExtArgs> | null;
};
export type StaffCountOutputTypeCountSchedulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ScheduleWhereInput;
};
export type StaffCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
export type StaffSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    facilityId?: boolean;
    fullName?: boolean;
    title?: boolean;
    isActive?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    schedules?: boolean | Prisma.Staff$schedulesArgs<ExtArgs>;
    appointments?: boolean | Prisma.Staff$appointmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.StaffCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staff"]>;
export type StaffSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    facilityId?: boolean;
    fullName?: boolean;
    title?: boolean;
    isActive?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staff"]>;
export type StaffSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    facilityId?: boolean;
    fullName?: boolean;
    title?: boolean;
    isActive?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staff"]>;
export type StaffSelectScalar = {
    id?: boolean;
    userId?: boolean;
    facilityId?: boolean;
    fullName?: boolean;
    title?: boolean;
    isActive?: boolean;
};
export type StaffOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "facilityId" | "fullName" | "title" | "isActive", ExtArgs["result"]["staff"]>;
export type StaffInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    schedules?: boolean | Prisma.Staff$schedulesArgs<ExtArgs>;
    appointments?: boolean | Prisma.Staff$appointmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.StaffCountOutputTypeDefaultArgs<ExtArgs>;
};
export type StaffIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
};
export type StaffIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
};
export type $StaffPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Staff";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        facility: Prisma.$FacilityPayload<ExtArgs>;
        schedules: Prisma.$SchedulePayload<ExtArgs>[];
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        facilityId: string;
        fullName: string;
        title: string | null;
        isActive: boolean;
    }, ExtArgs["result"]["staff"]>;
    composites: {};
};
export type StaffGetPayload<S extends boolean | null | undefined | StaffDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StaffPayload, S>;
export type StaffCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StaffFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StaffCountAggregateInputType | true;
};
export interface StaffDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Staff'];
        meta: {
            name: 'Staff';
        };
    };
    findUnique<T extends StaffFindUniqueArgs>(args: Prisma.SelectSubset<T, StaffFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StaffFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StaffFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StaffFindFirstArgs>(args?: Prisma.SelectSubset<T, StaffFindFirstArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StaffFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StaffFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StaffFindManyArgs>(args?: Prisma.SelectSubset<T, StaffFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StaffCreateArgs>(args: Prisma.SelectSubset<T, StaffCreateArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StaffCreateManyArgs>(args?: Prisma.SelectSubset<T, StaffCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StaffCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StaffCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StaffDeleteArgs>(args: Prisma.SelectSubset<T, StaffDeleteArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StaffUpdateArgs>(args: Prisma.SelectSubset<T, StaffUpdateArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StaffDeleteManyArgs>(args?: Prisma.SelectSubset<T, StaffDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StaffUpdateManyArgs>(args: Prisma.SelectSubset<T, StaffUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StaffUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StaffUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StaffUpsertArgs>(args: Prisma.SelectSubset<T, StaffUpsertArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StaffCountArgs>(args?: Prisma.Subset<T, StaffCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StaffCountAggregateOutputType> : number>;
    aggregate<T extends StaffAggregateArgs>(args: Prisma.Subset<T, StaffAggregateArgs>): Prisma.PrismaPromise<GetStaffAggregateType<T>>;
    groupBy<T extends StaffGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StaffGroupByArgs['orderBy'];
    } : {
        orderBy?: StaffGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StaffGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStaffGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StaffFieldRefs;
}
export interface Prisma__StaffClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    facility<T extends Prisma.FacilityDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FacilityDefaultArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    schedules<T extends Prisma.Staff$schedulesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Staff$schedulesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointments<T extends Prisma.Staff$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Staff$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StaffFieldRefs {
    readonly id: Prisma.FieldRef<"Staff", 'String'>;
    readonly userId: Prisma.FieldRef<"Staff", 'String'>;
    readonly facilityId: Prisma.FieldRef<"Staff", 'String'>;
    readonly fullName: Prisma.FieldRef<"Staff", 'String'>;
    readonly title: Prisma.FieldRef<"Staff", 'String'>;
    readonly isActive: Prisma.FieldRef<"Staff", 'Boolean'>;
}
export type StaffFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where: Prisma.StaffWhereUniqueInput;
};
export type StaffFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where: Prisma.StaffWhereUniqueInput;
};
export type StaffFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where?: Prisma.StaffWhereInput;
    orderBy?: Prisma.StaffOrderByWithRelationInput | Prisma.StaffOrderByWithRelationInput[];
    cursor?: Prisma.StaffWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffScalarFieldEnum | Prisma.StaffScalarFieldEnum[];
};
export type StaffFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where?: Prisma.StaffWhereInput;
    orderBy?: Prisma.StaffOrderByWithRelationInput | Prisma.StaffOrderByWithRelationInput[];
    cursor?: Prisma.StaffWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffScalarFieldEnum | Prisma.StaffScalarFieldEnum[];
};
export type StaffFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where?: Prisma.StaffWhereInput;
    orderBy?: Prisma.StaffOrderByWithRelationInput | Prisma.StaffOrderByWithRelationInput[];
    cursor?: Prisma.StaffWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffScalarFieldEnum | Prisma.StaffScalarFieldEnum[];
};
export type StaffCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffCreateInput, Prisma.StaffUncheckedCreateInput>;
};
export type StaffCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StaffCreateManyInput | Prisma.StaffCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StaffCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    data: Prisma.StaffCreateManyInput | Prisma.StaffCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StaffIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StaffUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffUpdateInput, Prisma.StaffUncheckedUpdateInput>;
    where: Prisma.StaffWhereUniqueInput;
};
export type StaffUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StaffUpdateManyMutationInput, Prisma.StaffUncheckedUpdateManyInput>;
    where?: Prisma.StaffWhereInput;
    limit?: number;
};
export type StaffUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffUpdateManyMutationInput, Prisma.StaffUncheckedUpdateManyInput>;
    where?: Prisma.StaffWhereInput;
    limit?: number;
    include?: Prisma.StaffIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StaffUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where: Prisma.StaffWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffCreateInput, Prisma.StaffUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StaffUpdateInput, Prisma.StaffUncheckedUpdateInput>;
};
export type StaffDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
    where: Prisma.StaffWhereUniqueInput;
};
export type StaffDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffWhereInput;
    limit?: number;
};
export type Staff$schedulesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Staff$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where?: Prisma.AppointmentWhereInput;
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    cursor?: Prisma.AppointmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AppointmentScalarFieldEnum | Prisma.AppointmentScalarFieldEnum[];
};
export type StaffDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffSelect<ExtArgs> | null;
    omit?: Prisma.StaffOmit<ExtArgs> | null;
    include?: Prisma.StaffInclude<ExtArgs> | null;
};
