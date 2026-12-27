import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PatientProfileModel = runtime.Types.Result.DefaultSelection<Prisma.$PatientProfilePayload>;
export type AggregatePatientProfile = {
    _count: PatientProfileCountAggregateOutputType | null;
    _min: PatientProfileMinAggregateOutputType | null;
    _max: PatientProfileMaxAggregateOutputType | null;
};
export type PatientProfileMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    fullName: string | null;
    phone: string | null;
    dateOfBirth: Date | null;
};
export type PatientProfileMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    fullName: string | null;
    phone: string | null;
    dateOfBirth: Date | null;
};
export type PatientProfileCountAggregateOutputType = {
    id: number;
    userId: number;
    fullName: number;
    phone: number;
    dateOfBirth: number;
    _all: number;
};
export type PatientProfileMinAggregateInputType = {
    id?: true;
    userId?: true;
    fullName?: true;
    phone?: true;
    dateOfBirth?: true;
};
export type PatientProfileMaxAggregateInputType = {
    id?: true;
    userId?: true;
    fullName?: true;
    phone?: true;
    dateOfBirth?: true;
};
export type PatientProfileCountAggregateInputType = {
    id?: true;
    userId?: true;
    fullName?: true;
    phone?: true;
    dateOfBirth?: true;
    _all?: true;
};
export type PatientProfileAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientProfileWhereInput;
    orderBy?: Prisma.PatientProfileOrderByWithRelationInput | Prisma.PatientProfileOrderByWithRelationInput[];
    cursor?: Prisma.PatientProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PatientProfileCountAggregateInputType;
    _min?: PatientProfileMinAggregateInputType;
    _max?: PatientProfileMaxAggregateInputType;
};
export type GetPatientProfileAggregateType<T extends PatientProfileAggregateArgs> = {
    [P in keyof T & keyof AggregatePatientProfile]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePatientProfile[P]> : Prisma.GetScalarType<T[P], AggregatePatientProfile[P]>;
};
export type PatientProfileGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientProfileWhereInput;
    orderBy?: Prisma.PatientProfileOrderByWithAggregationInput | Prisma.PatientProfileOrderByWithAggregationInput[];
    by: Prisma.PatientProfileScalarFieldEnum[] | Prisma.PatientProfileScalarFieldEnum;
    having?: Prisma.PatientProfileScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PatientProfileCountAggregateInputType | true;
    _min?: PatientProfileMinAggregateInputType;
    _max?: PatientProfileMaxAggregateInputType;
};
export type PatientProfileGroupByOutputType = {
    id: string;
    userId: string | null;
    fullName: string;
    phone: string;
    dateOfBirth: Date | null;
    _count: PatientProfileCountAggregateOutputType | null;
    _min: PatientProfileMinAggregateOutputType | null;
    _max: PatientProfileMaxAggregateOutputType | null;
};
export type GetPatientProfileGroupByPayload<T extends PatientProfileGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PatientProfileGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PatientProfileGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PatientProfileGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PatientProfileGroupByOutputType[P]>;
}>>;
export type PatientProfileWhereInput = {
    AND?: Prisma.PatientProfileWhereInput | Prisma.PatientProfileWhereInput[];
    OR?: Prisma.PatientProfileWhereInput[];
    NOT?: Prisma.PatientProfileWhereInput | Prisma.PatientProfileWhereInput[];
    id?: Prisma.StringFilter<"PatientProfile"> | string;
    userId?: Prisma.StringNullableFilter<"PatientProfile"> | string | null;
    fullName?: Prisma.StringFilter<"PatientProfile"> | string;
    phone?: Prisma.StringFilter<"PatientProfile"> | string;
    dateOfBirth?: Prisma.DateTimeNullableFilter<"PatientProfile"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    appointments?: Prisma.AppointmentListRelationFilter;
    queueEntries?: Prisma.QueueEntryListRelationFilter;
};
export type PatientProfileOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
    queueEntries?: Prisma.QueueEntryOrderByRelationAggregateInput;
};
export type PatientProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId?: string;
    AND?: Prisma.PatientProfileWhereInput | Prisma.PatientProfileWhereInput[];
    OR?: Prisma.PatientProfileWhereInput[];
    NOT?: Prisma.PatientProfileWhereInput | Prisma.PatientProfileWhereInput[];
    fullName?: Prisma.StringFilter<"PatientProfile"> | string;
    phone?: Prisma.StringFilter<"PatientProfile"> | string;
    dateOfBirth?: Prisma.DateTimeNullableFilter<"PatientProfile"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    appointments?: Prisma.AppointmentListRelationFilter;
    queueEntries?: Prisma.QueueEntryListRelationFilter;
}, "id" | "userId">;
export type PatientProfileOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PatientProfileCountOrderByAggregateInput;
    _max?: Prisma.PatientProfileMaxOrderByAggregateInput;
    _min?: Prisma.PatientProfileMinOrderByAggregateInput;
};
export type PatientProfileScalarWhereWithAggregatesInput = {
    AND?: Prisma.PatientProfileScalarWhereWithAggregatesInput | Prisma.PatientProfileScalarWhereWithAggregatesInput[];
    OR?: Prisma.PatientProfileScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PatientProfileScalarWhereWithAggregatesInput | Prisma.PatientProfileScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PatientProfile"> | string;
    userId?: Prisma.StringNullableWithAggregatesFilter<"PatientProfile"> | string | null;
    fullName?: Prisma.StringWithAggregatesFilter<"PatientProfile"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"PatientProfile"> | string;
    dateOfBirth?: Prisma.DateTimeNullableWithAggregatesFilter<"PatientProfile"> | Date | string | null;
};
export type PatientProfileCreateInput = {
    id?: string;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    user?: Prisma.UserCreateNestedOneWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    queueEntries?: Prisma.QueueEntryCreateNestedManyWithoutPatientInput;
};
export type PatientProfileUncheckedCreateInput = {
    id?: string;
    userId?: string | null;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    queueEntries?: Prisma.QueueEntryUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientProfileUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    queueEntries?: Prisma.QueueEntryUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    queueEntries?: Prisma.QueueEntryUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileCreateManyInput = {
    id?: string;
    userId?: string | null;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
};
export type PatientProfileUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PatientProfileUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type PatientProfileNullableScalarRelationFilter = {
    is?: Prisma.PatientProfileWhereInput | null;
    isNot?: Prisma.PatientProfileWhereInput | null;
};
export type PatientProfileCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrder;
};
export type PatientProfileMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrder;
};
export type PatientProfileMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    fullName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    dateOfBirth?: Prisma.SortOrder;
};
export type PatientProfileScalarRelationFilter = {
    is?: Prisma.PatientProfileWhereInput;
    isNot?: Prisma.PatientProfileWhereInput;
};
export type PatientProfileCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutUserInput, Prisma.PatientProfileUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutUserInput;
    connect?: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileUncheckedCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutUserInput, Prisma.PatientProfileUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutUserInput;
    connect?: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutUserInput, Prisma.PatientProfileUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutUserInput;
    upsert?: Prisma.PatientProfileUpsertWithoutUserInput;
    disconnect?: Prisma.PatientProfileWhereInput | boolean;
    delete?: Prisma.PatientProfileWhereInput | boolean;
    connect?: Prisma.PatientProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientProfileUpdateToOneWithWhereWithoutUserInput, Prisma.PatientProfileUpdateWithoutUserInput>, Prisma.PatientProfileUncheckedUpdateWithoutUserInput>;
};
export type PatientProfileUncheckedUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutUserInput, Prisma.PatientProfileUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutUserInput;
    upsert?: Prisma.PatientProfileUpsertWithoutUserInput;
    disconnect?: Prisma.PatientProfileWhereInput | boolean;
    delete?: Prisma.PatientProfileWhereInput | boolean;
    connect?: Prisma.PatientProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientProfileUpdateToOneWithWhereWithoutUserInput, Prisma.PatientProfileUpdateWithoutUserInput>, Prisma.PatientProfileUncheckedUpdateWithoutUserInput>;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type PatientProfileCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutAppointmentsInput, Prisma.PatientProfileUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutAppointmentsInput, Prisma.PatientProfileUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.PatientProfileUpsertWithoutAppointmentsInput;
    connect?: Prisma.PatientProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientProfileUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.PatientProfileUpdateWithoutAppointmentsInput>, Prisma.PatientProfileUncheckedUpdateWithoutAppointmentsInput>;
};
export type PatientProfileCreateNestedOneWithoutQueueEntriesInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutQueueEntriesInput, Prisma.PatientProfileUncheckedCreateWithoutQueueEntriesInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutQueueEntriesInput;
    connect?: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileUpdateOneRequiredWithoutQueueEntriesNestedInput = {
    create?: Prisma.XOR<Prisma.PatientProfileCreateWithoutQueueEntriesInput, Prisma.PatientProfileUncheckedCreateWithoutQueueEntriesInput>;
    connectOrCreate?: Prisma.PatientProfileCreateOrConnectWithoutQueueEntriesInput;
    upsert?: Prisma.PatientProfileUpsertWithoutQueueEntriesInput;
    connect?: Prisma.PatientProfileWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PatientProfileUpdateToOneWithWhereWithoutQueueEntriesInput, Prisma.PatientProfileUpdateWithoutQueueEntriesInput>, Prisma.PatientProfileUncheckedUpdateWithoutQueueEntriesInput>;
};
export type PatientProfileCreateWithoutUserInput = {
    id?: string;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
    queueEntries?: Prisma.QueueEntryCreateNestedManyWithoutPatientInput;
};
export type PatientProfileUncheckedCreateWithoutUserInput = {
    id?: string;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
    queueEntries?: Prisma.QueueEntryUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientProfileCreateOrConnectWithoutUserInput = {
    where: Prisma.PatientProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientProfileCreateWithoutUserInput, Prisma.PatientProfileUncheckedCreateWithoutUserInput>;
};
export type PatientProfileUpsertWithoutUserInput = {
    update: Prisma.XOR<Prisma.PatientProfileUpdateWithoutUserInput, Prisma.PatientProfileUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.PatientProfileCreateWithoutUserInput, Prisma.PatientProfileUncheckedCreateWithoutUserInput>;
    where?: Prisma.PatientProfileWhereInput;
};
export type PatientProfileUpdateToOneWithWhereWithoutUserInput = {
    where?: Prisma.PatientProfileWhereInput;
    data: Prisma.XOR<Prisma.PatientProfileUpdateWithoutUserInput, Prisma.PatientProfileUncheckedUpdateWithoutUserInput>;
};
export type PatientProfileUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
    queueEntries?: Prisma.QueueEntryUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
    queueEntries?: Prisma.QueueEntryUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileCreateWithoutAppointmentsInput = {
    id?: string;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    user?: Prisma.UserCreateNestedOneWithoutPatientInput;
    queueEntries?: Prisma.QueueEntryCreateNestedManyWithoutPatientInput;
};
export type PatientProfileUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    userId?: string | null;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    queueEntries?: Prisma.QueueEntryUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientProfileCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.PatientProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientProfileCreateWithoutAppointmentsInput, Prisma.PatientProfileUncheckedCreateWithoutAppointmentsInput>;
};
export type PatientProfileUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.PatientProfileUpdateWithoutAppointmentsInput, Prisma.PatientProfileUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.PatientProfileCreateWithoutAppointmentsInput, Prisma.PatientProfileUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.PatientProfileWhereInput;
};
export type PatientProfileUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.PatientProfileWhereInput;
    data: Prisma.XOR<Prisma.PatientProfileUpdateWithoutAppointmentsInput, Prisma.PatientProfileUncheckedUpdateWithoutAppointmentsInput>;
};
export type PatientProfileUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneWithoutPatientNestedInput;
    queueEntries?: Prisma.QueueEntryUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    queueEntries?: Prisma.QueueEntryUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileCreateWithoutQueueEntriesInput = {
    id?: string;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    user?: Prisma.UserCreateNestedOneWithoutPatientInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutPatientInput;
};
export type PatientProfileUncheckedCreateWithoutQueueEntriesInput = {
    id?: string;
    userId?: string | null;
    fullName: string;
    phone: string;
    dateOfBirth?: Date | string | null;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutPatientInput;
};
export type PatientProfileCreateOrConnectWithoutQueueEntriesInput = {
    where: Prisma.PatientProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientProfileCreateWithoutQueueEntriesInput, Prisma.PatientProfileUncheckedCreateWithoutQueueEntriesInput>;
};
export type PatientProfileUpsertWithoutQueueEntriesInput = {
    update: Prisma.XOR<Prisma.PatientProfileUpdateWithoutQueueEntriesInput, Prisma.PatientProfileUncheckedUpdateWithoutQueueEntriesInput>;
    create: Prisma.XOR<Prisma.PatientProfileCreateWithoutQueueEntriesInput, Prisma.PatientProfileUncheckedCreateWithoutQueueEntriesInput>;
    where?: Prisma.PatientProfileWhereInput;
};
export type PatientProfileUpdateToOneWithWhereWithoutQueueEntriesInput = {
    where?: Prisma.PatientProfileWhereInput;
    data: Prisma.XOR<Prisma.PatientProfileUpdateWithoutQueueEntriesInput, Prisma.PatientProfileUncheckedUpdateWithoutQueueEntriesInput>;
};
export type PatientProfileUpdateWithoutQueueEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneWithoutPatientNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileUncheckedUpdateWithoutQueueEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fullName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    dateOfBirth?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutPatientNestedInput;
};
export type PatientProfileCountOutputType = {
    appointments: number;
    queueEntries: number;
};
export type PatientProfileCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    appointments?: boolean | PatientProfileCountOutputTypeCountAppointmentsArgs;
    queueEntries?: boolean | PatientProfileCountOutputTypeCountQueueEntriesArgs;
};
export type PatientProfileCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileCountOutputTypeSelect<ExtArgs> | null;
};
export type PatientProfileCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
export type PatientProfileCountOutputTypeCountQueueEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueEntryWhereInput;
};
export type PatientProfileSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    fullName?: boolean;
    phone?: boolean;
    dateOfBirth?: boolean;
    user?: boolean | Prisma.PatientProfile$userArgs<ExtArgs>;
    appointments?: boolean | Prisma.PatientProfile$appointmentsArgs<ExtArgs>;
    queueEntries?: boolean | Prisma.PatientProfile$queueEntriesArgs<ExtArgs>;
    _count?: boolean | Prisma.PatientProfileCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["patientProfile"]>;
export type PatientProfileSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    fullName?: boolean;
    phone?: boolean;
    dateOfBirth?: boolean;
    user?: boolean | Prisma.PatientProfile$userArgs<ExtArgs>;
}, ExtArgs["result"]["patientProfile"]>;
export type PatientProfileSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    fullName?: boolean;
    phone?: boolean;
    dateOfBirth?: boolean;
    user?: boolean | Prisma.PatientProfile$userArgs<ExtArgs>;
}, ExtArgs["result"]["patientProfile"]>;
export type PatientProfileSelectScalar = {
    id?: boolean;
    userId?: boolean;
    fullName?: boolean;
    phone?: boolean;
    dateOfBirth?: boolean;
};
export type PatientProfileOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "fullName" | "phone" | "dateOfBirth", ExtArgs["result"]["patientProfile"]>;
export type PatientProfileInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.PatientProfile$userArgs<ExtArgs>;
    appointments?: boolean | Prisma.PatientProfile$appointmentsArgs<ExtArgs>;
    queueEntries?: boolean | Prisma.PatientProfile$queueEntriesArgs<ExtArgs>;
    _count?: boolean | Prisma.PatientProfileCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PatientProfileIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.PatientProfile$userArgs<ExtArgs>;
};
export type PatientProfileIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.PatientProfile$userArgs<ExtArgs>;
};
export type $PatientProfilePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PatientProfile";
    objects: {
        user: Prisma.$UserPayload<ExtArgs> | null;
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
        queueEntries: Prisma.$QueueEntryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string | null;
        fullName: string;
        phone: string;
        dateOfBirth: Date | null;
    }, ExtArgs["result"]["patientProfile"]>;
    composites: {};
};
export type PatientProfileGetPayload<S extends boolean | null | undefined | PatientProfileDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload, S>;
export type PatientProfileCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PatientProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PatientProfileCountAggregateInputType | true;
};
export interface PatientProfileDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PatientProfile'];
        meta: {
            name: 'PatientProfile';
        };
    };
    findUnique<T extends PatientProfileFindUniqueArgs>(args: Prisma.SelectSubset<T, PatientProfileFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PatientProfileFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PatientProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PatientProfileFindFirstArgs>(args?: Prisma.SelectSubset<T, PatientProfileFindFirstArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PatientProfileFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PatientProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PatientProfileFindManyArgs>(args?: Prisma.SelectSubset<T, PatientProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PatientProfileCreateArgs>(args: Prisma.SelectSubset<T, PatientProfileCreateArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PatientProfileCreateManyArgs>(args?: Prisma.SelectSubset<T, PatientProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PatientProfileCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PatientProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PatientProfileDeleteArgs>(args: Prisma.SelectSubset<T, PatientProfileDeleteArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PatientProfileUpdateArgs>(args: Prisma.SelectSubset<T, PatientProfileUpdateArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PatientProfileDeleteManyArgs>(args?: Prisma.SelectSubset<T, PatientProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PatientProfileUpdateManyArgs>(args: Prisma.SelectSubset<T, PatientProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PatientProfileUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PatientProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PatientProfileUpsertArgs>(args: Prisma.SelectSubset<T, PatientProfileUpsertArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PatientProfileCountArgs>(args?: Prisma.Subset<T, PatientProfileCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PatientProfileCountAggregateOutputType> : number>;
    aggregate<T extends PatientProfileAggregateArgs>(args: Prisma.Subset<T, PatientProfileAggregateArgs>): Prisma.PrismaPromise<GetPatientProfileAggregateType<T>>;
    groupBy<T extends PatientProfileGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PatientProfileGroupByArgs['orderBy'];
    } : {
        orderBy?: PatientProfileGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PatientProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPatientProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PatientProfileFieldRefs;
}
export interface Prisma__PatientProfileClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.PatientProfile$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientProfile$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    appointments<T extends Prisma.PatientProfile$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientProfile$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    queueEntries<T extends Prisma.PatientProfile$queueEntriesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientProfile$queueEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PatientProfileFieldRefs {
    readonly id: Prisma.FieldRef<"PatientProfile", 'String'>;
    readonly userId: Prisma.FieldRef<"PatientProfile", 'String'>;
    readonly fullName: Prisma.FieldRef<"PatientProfile", 'String'>;
    readonly phone: Prisma.FieldRef<"PatientProfile", 'String'>;
    readonly dateOfBirth: Prisma.FieldRef<"PatientProfile", 'DateTime'>;
}
export type PatientProfileFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where?: Prisma.PatientProfileWhereInput;
    orderBy?: Prisma.PatientProfileOrderByWithRelationInput | Prisma.PatientProfileOrderByWithRelationInput[];
    cursor?: Prisma.PatientProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PatientProfileScalarFieldEnum | Prisma.PatientProfileScalarFieldEnum[];
};
export type PatientProfileFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where?: Prisma.PatientProfileWhereInput;
    orderBy?: Prisma.PatientProfileOrderByWithRelationInput | Prisma.PatientProfileOrderByWithRelationInput[];
    cursor?: Prisma.PatientProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PatientProfileScalarFieldEnum | Prisma.PatientProfileScalarFieldEnum[];
};
export type PatientProfileFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where?: Prisma.PatientProfileWhereInput;
    orderBy?: Prisma.PatientProfileOrderByWithRelationInput | Prisma.PatientProfileOrderByWithRelationInput[];
    cursor?: Prisma.PatientProfileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PatientProfileScalarFieldEnum | Prisma.PatientProfileScalarFieldEnum[];
};
export type PatientProfileCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PatientProfileCreateInput, Prisma.PatientProfileUncheckedCreateInput>;
};
export type PatientProfileCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PatientProfileCreateManyInput | Prisma.PatientProfileCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PatientProfileCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    data: Prisma.PatientProfileCreateManyInput | Prisma.PatientProfileCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PatientProfileIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PatientProfileUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PatientProfileUpdateInput, Prisma.PatientProfileUncheckedUpdateInput>;
    where: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PatientProfileUpdateManyMutationInput, Prisma.PatientProfileUncheckedUpdateManyInput>;
    where?: Prisma.PatientProfileWhereInput;
    limit?: number;
};
export type PatientProfileUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PatientProfileUpdateManyMutationInput, Prisma.PatientProfileUncheckedUpdateManyInput>;
    where?: Prisma.PatientProfileWhereInput;
    limit?: number;
    include?: Prisma.PatientProfileIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PatientProfileUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where: Prisma.PatientProfileWhereUniqueInput;
    create: Prisma.XOR<Prisma.PatientProfileCreateInput, Prisma.PatientProfileUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PatientProfileUpdateInput, Prisma.PatientProfileUncheckedUpdateInput>;
};
export type PatientProfileDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
    where: Prisma.PatientProfileWhereUniqueInput;
};
export type PatientProfileDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PatientProfileWhereInput;
    limit?: number;
};
export type PatientProfile$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type PatientProfile$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type PatientProfile$queueEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    where?: Prisma.QueueEntryWhereInput;
    orderBy?: Prisma.QueueEntryOrderByWithRelationInput | Prisma.QueueEntryOrderByWithRelationInput[];
    cursor?: Prisma.QueueEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QueueEntryScalarFieldEnum | Prisma.QueueEntryScalarFieldEnum[];
};
export type PatientProfileDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PatientProfileSelect<ExtArgs> | null;
    omit?: Prisma.PatientProfileOmit<ExtArgs> | null;
    include?: Prisma.PatientProfileInclude<ExtArgs> | null;
};
