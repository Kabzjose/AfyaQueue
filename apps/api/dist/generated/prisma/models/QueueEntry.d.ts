import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type QueueEntryModel = runtime.Types.Result.DefaultSelection<Prisma.$QueueEntryPayload>;
export type AggregateQueueEntry = {
    _count: QueueEntryCountAggregateOutputType | null;
    _avg: QueueEntryAvgAggregateOutputType | null;
    _sum: QueueEntrySumAggregateOutputType | null;
    _min: QueueEntryMinAggregateOutputType | null;
    _max: QueueEntryMaxAggregateOutputType | null;
};
export type QueueEntryAvgAggregateOutputType = {
    ticketNumber: number | null;
};
export type QueueEntrySumAggregateOutputType = {
    ticketNumber: number | null;
};
export type QueueEntryMinAggregateOutputType = {
    id: string | null;
    facilityId: string | null;
    patientId: string | null;
    appointmentId: string | null;
    queueDate: Date | null;
    ticketNumber: number | null;
    priority: $Enums.Priority | null;
    status: $Enums.QueueStatus | null;
    checkedInAt: Date | null;
    calledAt: Date | null;
    completedAt: Date | null;
};
export type QueueEntryMaxAggregateOutputType = {
    id: string | null;
    facilityId: string | null;
    patientId: string | null;
    appointmentId: string | null;
    queueDate: Date | null;
    ticketNumber: number | null;
    priority: $Enums.Priority | null;
    status: $Enums.QueueStatus | null;
    checkedInAt: Date | null;
    calledAt: Date | null;
    completedAt: Date | null;
};
export type QueueEntryCountAggregateOutputType = {
    id: number;
    facilityId: number;
    patientId: number;
    appointmentId: number;
    queueDate: number;
    ticketNumber: number;
    priority: number;
    status: number;
    checkedInAt: number;
    calledAt: number;
    completedAt: number;
    _all: number;
};
export type QueueEntryAvgAggregateInputType = {
    ticketNumber?: true;
};
export type QueueEntrySumAggregateInputType = {
    ticketNumber?: true;
};
export type QueueEntryMinAggregateInputType = {
    id?: true;
    facilityId?: true;
    patientId?: true;
    appointmentId?: true;
    queueDate?: true;
    ticketNumber?: true;
    priority?: true;
    status?: true;
    checkedInAt?: true;
    calledAt?: true;
    completedAt?: true;
};
export type QueueEntryMaxAggregateInputType = {
    id?: true;
    facilityId?: true;
    patientId?: true;
    appointmentId?: true;
    queueDate?: true;
    ticketNumber?: true;
    priority?: true;
    status?: true;
    checkedInAt?: true;
    calledAt?: true;
    completedAt?: true;
};
export type QueueEntryCountAggregateInputType = {
    id?: true;
    facilityId?: true;
    patientId?: true;
    appointmentId?: true;
    queueDate?: true;
    ticketNumber?: true;
    priority?: true;
    status?: true;
    checkedInAt?: true;
    calledAt?: true;
    completedAt?: true;
    _all?: true;
};
export type QueueEntryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueEntryWhereInput;
    orderBy?: Prisma.QueueEntryOrderByWithRelationInput | Prisma.QueueEntryOrderByWithRelationInput[];
    cursor?: Prisma.QueueEntryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | QueueEntryCountAggregateInputType;
    _avg?: QueueEntryAvgAggregateInputType;
    _sum?: QueueEntrySumAggregateInputType;
    _min?: QueueEntryMinAggregateInputType;
    _max?: QueueEntryMaxAggregateInputType;
};
export type GetQueueEntryAggregateType<T extends QueueEntryAggregateArgs> = {
    [P in keyof T & keyof AggregateQueueEntry]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateQueueEntry[P]> : Prisma.GetScalarType<T[P], AggregateQueueEntry[P]>;
};
export type QueueEntryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueEntryWhereInput;
    orderBy?: Prisma.QueueEntryOrderByWithAggregationInput | Prisma.QueueEntryOrderByWithAggregationInput[];
    by: Prisma.QueueEntryScalarFieldEnum[] | Prisma.QueueEntryScalarFieldEnum;
    having?: Prisma.QueueEntryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: QueueEntryCountAggregateInputType | true;
    _avg?: QueueEntryAvgAggregateInputType;
    _sum?: QueueEntrySumAggregateInputType;
    _min?: QueueEntryMinAggregateInputType;
    _max?: QueueEntryMaxAggregateInputType;
};
export type QueueEntryGroupByOutputType = {
    id: string;
    facilityId: string;
    patientId: string;
    appointmentId: string | null;
    queueDate: Date;
    ticketNumber: number;
    priority: $Enums.Priority;
    status: $Enums.QueueStatus;
    checkedInAt: Date;
    calledAt: Date | null;
    completedAt: Date | null;
    _count: QueueEntryCountAggregateOutputType | null;
    _avg: QueueEntryAvgAggregateOutputType | null;
    _sum: QueueEntrySumAggregateOutputType | null;
    _min: QueueEntryMinAggregateOutputType | null;
    _max: QueueEntryMaxAggregateOutputType | null;
};
export type GetQueueEntryGroupByPayload<T extends QueueEntryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<QueueEntryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof QueueEntryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], QueueEntryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], QueueEntryGroupByOutputType[P]>;
}>>;
export type QueueEntryWhereInput = {
    AND?: Prisma.QueueEntryWhereInput | Prisma.QueueEntryWhereInput[];
    OR?: Prisma.QueueEntryWhereInput[];
    NOT?: Prisma.QueueEntryWhereInput | Prisma.QueueEntryWhereInput[];
    id?: Prisma.StringFilter<"QueueEntry"> | string;
    facilityId?: Prisma.StringFilter<"QueueEntry"> | string;
    patientId?: Prisma.StringFilter<"QueueEntry"> | string;
    appointmentId?: Prisma.StringNullableFilter<"QueueEntry"> | string | null;
    queueDate?: Prisma.DateTimeFilter<"QueueEntry"> | Date | string;
    ticketNumber?: Prisma.IntFilter<"QueueEntry"> | number;
    priority?: Prisma.EnumPriorityFilter<"QueueEntry"> | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFilter<"QueueEntry"> | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFilter<"QueueEntry"> | Date | string;
    calledAt?: Prisma.DateTimeNullableFilter<"QueueEntry"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"QueueEntry"> | Date | string | null;
    facility?: Prisma.XOR<Prisma.FacilityScalarRelationFilter, Prisma.FacilityWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientProfileScalarRelationFilter, Prisma.PatientProfileWhereInput>;
    appointment?: Prisma.XOR<Prisma.AppointmentNullableScalarRelationFilter, Prisma.AppointmentWhereInput> | null;
};
export type QueueEntryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    ticketNumber?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    calledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    facility?: Prisma.FacilityOrderByWithRelationInput;
    patient?: Prisma.PatientProfileOrderByWithRelationInput;
    appointment?: Prisma.AppointmentOrderByWithRelationInput;
};
export type QueueEntryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    appointmentId?: string;
    facilityId_queueDate_ticketNumber?: Prisma.QueueEntryFacilityIdQueueDateTicketNumberCompoundUniqueInput;
    AND?: Prisma.QueueEntryWhereInput | Prisma.QueueEntryWhereInput[];
    OR?: Prisma.QueueEntryWhereInput[];
    NOT?: Prisma.QueueEntryWhereInput | Prisma.QueueEntryWhereInput[];
    facilityId?: Prisma.StringFilter<"QueueEntry"> | string;
    patientId?: Prisma.StringFilter<"QueueEntry"> | string;
    queueDate?: Prisma.DateTimeFilter<"QueueEntry"> | Date | string;
    ticketNumber?: Prisma.IntFilter<"QueueEntry"> | number;
    priority?: Prisma.EnumPriorityFilter<"QueueEntry"> | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFilter<"QueueEntry"> | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFilter<"QueueEntry"> | Date | string;
    calledAt?: Prisma.DateTimeNullableFilter<"QueueEntry"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"QueueEntry"> | Date | string | null;
    facility?: Prisma.XOR<Prisma.FacilityScalarRelationFilter, Prisma.FacilityWhereInput>;
    patient?: Prisma.XOR<Prisma.PatientProfileScalarRelationFilter, Prisma.PatientProfileWhereInput>;
    appointment?: Prisma.XOR<Prisma.AppointmentNullableScalarRelationFilter, Prisma.AppointmentWhereInput> | null;
}, "id" | "appointmentId" | "facilityId_queueDate_ticketNumber">;
export type QueueEntryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    ticketNumber?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    calledAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.QueueEntryCountOrderByAggregateInput;
    _avg?: Prisma.QueueEntryAvgOrderByAggregateInput;
    _max?: Prisma.QueueEntryMaxOrderByAggregateInput;
    _min?: Prisma.QueueEntryMinOrderByAggregateInput;
    _sum?: Prisma.QueueEntrySumOrderByAggregateInput;
};
export type QueueEntryScalarWhereWithAggregatesInput = {
    AND?: Prisma.QueueEntryScalarWhereWithAggregatesInput | Prisma.QueueEntryScalarWhereWithAggregatesInput[];
    OR?: Prisma.QueueEntryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.QueueEntryScalarWhereWithAggregatesInput | Prisma.QueueEntryScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"QueueEntry"> | string;
    facilityId?: Prisma.StringWithAggregatesFilter<"QueueEntry"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"QueueEntry"> | string;
    appointmentId?: Prisma.StringNullableWithAggregatesFilter<"QueueEntry"> | string | null;
    queueDate?: Prisma.DateTimeWithAggregatesFilter<"QueueEntry"> | Date | string;
    ticketNumber?: Prisma.IntWithAggregatesFilter<"QueueEntry"> | number;
    priority?: Prisma.EnumPriorityWithAggregatesFilter<"QueueEntry"> | $Enums.Priority;
    status?: Prisma.EnumQueueStatusWithAggregatesFilter<"QueueEntry"> | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeWithAggregatesFilter<"QueueEntry"> | Date | string;
    calledAt?: Prisma.DateTimeNullableWithAggregatesFilter<"QueueEntry"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"QueueEntry"> | Date | string | null;
};
export type QueueEntryCreateInput = {
    id?: string;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
    facility: Prisma.FacilityCreateNestedOneWithoutQueueEntriesInput;
    patient: Prisma.PatientProfileCreateNestedOneWithoutQueueEntriesInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutQueueEntryInput;
};
export type QueueEntryUncheckedCreateInput = {
    id?: string;
    facilityId: string;
    patientId: string;
    appointmentId?: string | null;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutQueueEntriesNestedInput;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutQueueEntriesNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutQueueEntryNestedInput;
};
export type QueueEntryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryCreateManyInput = {
    id?: string;
    facilityId: string;
    patientId: string;
    appointmentId?: string | null;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryListRelationFilter = {
    every?: Prisma.QueueEntryWhereInput;
    some?: Prisma.QueueEntryWhereInput;
    none?: Prisma.QueueEntryWhereInput;
};
export type QueueEntryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type QueueEntryNullableScalarRelationFilter = {
    is?: Prisma.QueueEntryWhereInput | null;
    isNot?: Prisma.QueueEntryWhereInput | null;
};
export type QueueEntryFacilityIdQueueDateTicketNumberCompoundUniqueInput = {
    facilityId: string;
    queueDate: Date | string;
    ticketNumber: number;
};
export type QueueEntryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    ticketNumber?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    calledAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type QueueEntryAvgOrderByAggregateInput = {
    ticketNumber?: Prisma.SortOrder;
};
export type QueueEntryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    ticketNumber?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    calledAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type QueueEntryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    appointmentId?: Prisma.SortOrder;
    queueDate?: Prisma.SortOrder;
    ticketNumber?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    calledAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type QueueEntrySumOrderByAggregateInput = {
    ticketNumber?: Prisma.SortOrder;
};
export type QueueEntryCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutPatientInput, Prisma.QueueEntryUncheckedCreateWithoutPatientInput> | Prisma.QueueEntryCreateWithoutPatientInput[] | Prisma.QueueEntryUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutPatientInput | Prisma.QueueEntryCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.QueueEntryCreateManyPatientInputEnvelope;
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
};
export type QueueEntryUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutPatientInput, Prisma.QueueEntryUncheckedCreateWithoutPatientInput> | Prisma.QueueEntryCreateWithoutPatientInput[] | Prisma.QueueEntryUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutPatientInput | Prisma.QueueEntryCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.QueueEntryCreateManyPatientInputEnvelope;
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
};
export type QueueEntryUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutPatientInput, Prisma.QueueEntryUncheckedCreateWithoutPatientInput> | Prisma.QueueEntryCreateWithoutPatientInput[] | Prisma.QueueEntryUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutPatientInput | Prisma.QueueEntryCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.QueueEntryUpsertWithWhereUniqueWithoutPatientInput | Prisma.QueueEntryUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.QueueEntryCreateManyPatientInputEnvelope;
    set?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    disconnect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    delete?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    update?: Prisma.QueueEntryUpdateWithWhereUniqueWithoutPatientInput | Prisma.QueueEntryUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.QueueEntryUpdateManyWithWhereWithoutPatientInput | Prisma.QueueEntryUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.QueueEntryScalarWhereInput | Prisma.QueueEntryScalarWhereInput[];
};
export type QueueEntryUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutPatientInput, Prisma.QueueEntryUncheckedCreateWithoutPatientInput> | Prisma.QueueEntryCreateWithoutPatientInput[] | Prisma.QueueEntryUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutPatientInput | Prisma.QueueEntryCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.QueueEntryUpsertWithWhereUniqueWithoutPatientInput | Prisma.QueueEntryUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.QueueEntryCreateManyPatientInputEnvelope;
    set?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    disconnect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    delete?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    update?: Prisma.QueueEntryUpdateWithWhereUniqueWithoutPatientInput | Prisma.QueueEntryUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.QueueEntryUpdateManyWithWhereWithoutPatientInput | Prisma.QueueEntryUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.QueueEntryScalarWhereInput | Prisma.QueueEntryScalarWhereInput[];
};
export type QueueEntryCreateNestedManyWithoutFacilityInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutFacilityInput, Prisma.QueueEntryUncheckedCreateWithoutFacilityInput> | Prisma.QueueEntryCreateWithoutFacilityInput[] | Prisma.QueueEntryUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutFacilityInput | Prisma.QueueEntryCreateOrConnectWithoutFacilityInput[];
    createMany?: Prisma.QueueEntryCreateManyFacilityInputEnvelope;
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
};
export type QueueEntryUncheckedCreateNestedManyWithoutFacilityInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutFacilityInput, Prisma.QueueEntryUncheckedCreateWithoutFacilityInput> | Prisma.QueueEntryCreateWithoutFacilityInput[] | Prisma.QueueEntryUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutFacilityInput | Prisma.QueueEntryCreateOrConnectWithoutFacilityInput[];
    createMany?: Prisma.QueueEntryCreateManyFacilityInputEnvelope;
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
};
export type QueueEntryUpdateManyWithoutFacilityNestedInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutFacilityInput, Prisma.QueueEntryUncheckedCreateWithoutFacilityInput> | Prisma.QueueEntryCreateWithoutFacilityInput[] | Prisma.QueueEntryUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutFacilityInput | Prisma.QueueEntryCreateOrConnectWithoutFacilityInput[];
    upsert?: Prisma.QueueEntryUpsertWithWhereUniqueWithoutFacilityInput | Prisma.QueueEntryUpsertWithWhereUniqueWithoutFacilityInput[];
    createMany?: Prisma.QueueEntryCreateManyFacilityInputEnvelope;
    set?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    disconnect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    delete?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    update?: Prisma.QueueEntryUpdateWithWhereUniqueWithoutFacilityInput | Prisma.QueueEntryUpdateWithWhereUniqueWithoutFacilityInput[];
    updateMany?: Prisma.QueueEntryUpdateManyWithWhereWithoutFacilityInput | Prisma.QueueEntryUpdateManyWithWhereWithoutFacilityInput[];
    deleteMany?: Prisma.QueueEntryScalarWhereInput | Prisma.QueueEntryScalarWhereInput[];
};
export type QueueEntryUncheckedUpdateManyWithoutFacilityNestedInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutFacilityInput, Prisma.QueueEntryUncheckedCreateWithoutFacilityInput> | Prisma.QueueEntryCreateWithoutFacilityInput[] | Prisma.QueueEntryUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutFacilityInput | Prisma.QueueEntryCreateOrConnectWithoutFacilityInput[];
    upsert?: Prisma.QueueEntryUpsertWithWhereUniqueWithoutFacilityInput | Prisma.QueueEntryUpsertWithWhereUniqueWithoutFacilityInput[];
    createMany?: Prisma.QueueEntryCreateManyFacilityInputEnvelope;
    set?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    disconnect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    delete?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    connect?: Prisma.QueueEntryWhereUniqueInput | Prisma.QueueEntryWhereUniqueInput[];
    update?: Prisma.QueueEntryUpdateWithWhereUniqueWithoutFacilityInput | Prisma.QueueEntryUpdateWithWhereUniqueWithoutFacilityInput[];
    updateMany?: Prisma.QueueEntryUpdateManyWithWhereWithoutFacilityInput | Prisma.QueueEntryUpdateManyWithWhereWithoutFacilityInput[];
    deleteMany?: Prisma.QueueEntryScalarWhereInput | Prisma.QueueEntryScalarWhereInput[];
};
export type QueueEntryCreateNestedOneWithoutAppointmentInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutAppointmentInput, Prisma.QueueEntryUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutAppointmentInput;
    connect?: Prisma.QueueEntryWhereUniqueInput;
};
export type QueueEntryUncheckedCreateNestedOneWithoutAppointmentInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutAppointmentInput, Prisma.QueueEntryUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutAppointmentInput;
    connect?: Prisma.QueueEntryWhereUniqueInput;
};
export type QueueEntryUpdateOneWithoutAppointmentNestedInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutAppointmentInput, Prisma.QueueEntryUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutAppointmentInput;
    upsert?: Prisma.QueueEntryUpsertWithoutAppointmentInput;
    disconnect?: Prisma.QueueEntryWhereInput | boolean;
    delete?: Prisma.QueueEntryWhereInput | boolean;
    connect?: Prisma.QueueEntryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QueueEntryUpdateToOneWithWhereWithoutAppointmentInput, Prisma.QueueEntryUpdateWithoutAppointmentInput>, Prisma.QueueEntryUncheckedUpdateWithoutAppointmentInput>;
};
export type QueueEntryUncheckedUpdateOneWithoutAppointmentNestedInput = {
    create?: Prisma.XOR<Prisma.QueueEntryCreateWithoutAppointmentInput, Prisma.QueueEntryUncheckedCreateWithoutAppointmentInput>;
    connectOrCreate?: Prisma.QueueEntryCreateOrConnectWithoutAppointmentInput;
    upsert?: Prisma.QueueEntryUpsertWithoutAppointmentInput;
    disconnect?: Prisma.QueueEntryWhereInput | boolean;
    delete?: Prisma.QueueEntryWhereInput | boolean;
    connect?: Prisma.QueueEntryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.QueueEntryUpdateToOneWithWhereWithoutAppointmentInput, Prisma.QueueEntryUpdateWithoutAppointmentInput>, Prisma.QueueEntryUncheckedUpdateWithoutAppointmentInput>;
};
export type EnumPriorityFieldUpdateOperationsInput = {
    set?: $Enums.Priority;
};
export type EnumQueueStatusFieldUpdateOperationsInput = {
    set?: $Enums.QueueStatus;
};
export type QueueEntryCreateWithoutPatientInput = {
    id?: string;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
    facility: Prisma.FacilityCreateNestedOneWithoutQueueEntriesInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutQueueEntryInput;
};
export type QueueEntryUncheckedCreateWithoutPatientInput = {
    id?: string;
    facilityId: string;
    appointmentId?: string | null;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryCreateOrConnectWithoutPatientInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.QueueEntryCreateWithoutPatientInput, Prisma.QueueEntryUncheckedCreateWithoutPatientInput>;
};
export type QueueEntryCreateManyPatientInputEnvelope = {
    data: Prisma.QueueEntryCreateManyPatientInput | Prisma.QueueEntryCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type QueueEntryUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    update: Prisma.XOR<Prisma.QueueEntryUpdateWithoutPatientInput, Prisma.QueueEntryUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.QueueEntryCreateWithoutPatientInput, Prisma.QueueEntryUncheckedCreateWithoutPatientInput>;
};
export type QueueEntryUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    data: Prisma.XOR<Prisma.QueueEntryUpdateWithoutPatientInput, Prisma.QueueEntryUncheckedUpdateWithoutPatientInput>;
};
export type QueueEntryUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.QueueEntryScalarWhereInput;
    data: Prisma.XOR<Prisma.QueueEntryUpdateManyMutationInput, Prisma.QueueEntryUncheckedUpdateManyWithoutPatientInput>;
};
export type QueueEntryScalarWhereInput = {
    AND?: Prisma.QueueEntryScalarWhereInput | Prisma.QueueEntryScalarWhereInput[];
    OR?: Prisma.QueueEntryScalarWhereInput[];
    NOT?: Prisma.QueueEntryScalarWhereInput | Prisma.QueueEntryScalarWhereInput[];
    id?: Prisma.StringFilter<"QueueEntry"> | string;
    facilityId?: Prisma.StringFilter<"QueueEntry"> | string;
    patientId?: Prisma.StringFilter<"QueueEntry"> | string;
    appointmentId?: Prisma.StringNullableFilter<"QueueEntry"> | string | null;
    queueDate?: Prisma.DateTimeFilter<"QueueEntry"> | Date | string;
    ticketNumber?: Prisma.IntFilter<"QueueEntry"> | number;
    priority?: Prisma.EnumPriorityFilter<"QueueEntry"> | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFilter<"QueueEntry"> | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFilter<"QueueEntry"> | Date | string;
    calledAt?: Prisma.DateTimeNullableFilter<"QueueEntry"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"QueueEntry"> | Date | string | null;
};
export type QueueEntryCreateWithoutFacilityInput = {
    id?: string;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
    patient: Prisma.PatientProfileCreateNestedOneWithoutQueueEntriesInput;
    appointment?: Prisma.AppointmentCreateNestedOneWithoutQueueEntryInput;
};
export type QueueEntryUncheckedCreateWithoutFacilityInput = {
    id?: string;
    patientId: string;
    appointmentId?: string | null;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryCreateOrConnectWithoutFacilityInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.QueueEntryCreateWithoutFacilityInput, Prisma.QueueEntryUncheckedCreateWithoutFacilityInput>;
};
export type QueueEntryCreateManyFacilityInputEnvelope = {
    data: Prisma.QueueEntryCreateManyFacilityInput | Prisma.QueueEntryCreateManyFacilityInput[];
    skipDuplicates?: boolean;
};
export type QueueEntryUpsertWithWhereUniqueWithoutFacilityInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    update: Prisma.XOR<Prisma.QueueEntryUpdateWithoutFacilityInput, Prisma.QueueEntryUncheckedUpdateWithoutFacilityInput>;
    create: Prisma.XOR<Prisma.QueueEntryCreateWithoutFacilityInput, Prisma.QueueEntryUncheckedCreateWithoutFacilityInput>;
};
export type QueueEntryUpdateWithWhereUniqueWithoutFacilityInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    data: Prisma.XOR<Prisma.QueueEntryUpdateWithoutFacilityInput, Prisma.QueueEntryUncheckedUpdateWithoutFacilityInput>;
};
export type QueueEntryUpdateManyWithWhereWithoutFacilityInput = {
    where: Prisma.QueueEntryScalarWhereInput;
    data: Prisma.XOR<Prisma.QueueEntryUpdateManyMutationInput, Prisma.QueueEntryUncheckedUpdateManyWithoutFacilityInput>;
};
export type QueueEntryCreateWithoutAppointmentInput = {
    id?: string;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
    facility: Prisma.FacilityCreateNestedOneWithoutQueueEntriesInput;
    patient: Prisma.PatientProfileCreateNestedOneWithoutQueueEntriesInput;
};
export type QueueEntryUncheckedCreateWithoutAppointmentInput = {
    id?: string;
    facilityId: string;
    patientId: string;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryCreateOrConnectWithoutAppointmentInput = {
    where: Prisma.QueueEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.QueueEntryCreateWithoutAppointmentInput, Prisma.QueueEntryUncheckedCreateWithoutAppointmentInput>;
};
export type QueueEntryUpsertWithoutAppointmentInput = {
    update: Prisma.XOR<Prisma.QueueEntryUpdateWithoutAppointmentInput, Prisma.QueueEntryUncheckedUpdateWithoutAppointmentInput>;
    create: Prisma.XOR<Prisma.QueueEntryCreateWithoutAppointmentInput, Prisma.QueueEntryUncheckedCreateWithoutAppointmentInput>;
    where?: Prisma.QueueEntryWhereInput;
};
export type QueueEntryUpdateToOneWithWhereWithoutAppointmentInput = {
    where?: Prisma.QueueEntryWhereInput;
    data: Prisma.XOR<Prisma.QueueEntryUpdateWithoutAppointmentInput, Prisma.QueueEntryUncheckedUpdateWithoutAppointmentInput>;
};
export type QueueEntryUpdateWithoutAppointmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutQueueEntriesNestedInput;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutQueueEntriesNestedInput;
};
export type QueueEntryUncheckedUpdateWithoutAppointmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryCreateManyPatientInput = {
    id?: string;
    facilityId: string;
    appointmentId?: string | null;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutQueueEntriesNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutQueueEntryNestedInput;
};
export type QueueEntryUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryCreateManyFacilityInput = {
    id?: string;
    patientId: string;
    appointmentId?: string | null;
    queueDate: Date | string;
    ticketNumber: number;
    priority?: $Enums.Priority;
    status?: $Enums.QueueStatus;
    checkedInAt?: Date | string;
    calledAt?: Date | string | null;
    completedAt?: Date | string | null;
};
export type QueueEntryUpdateWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutQueueEntriesNestedInput;
    appointment?: Prisma.AppointmentUpdateOneWithoutQueueEntryNestedInput;
};
export type QueueEntryUncheckedUpdateWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntryUncheckedUpdateManyWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    appointmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    queueDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumQueueStatusFieldUpdateOperationsInput | $Enums.QueueStatus;
    checkedInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    calledAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type QueueEntrySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    facilityId?: boolean;
    patientId?: boolean;
    appointmentId?: boolean;
    queueDate?: boolean;
    ticketNumber?: boolean;
    priority?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    calledAt?: boolean;
    completedAt?: boolean;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.QueueEntry$appointmentArgs<ExtArgs>;
}, ExtArgs["result"]["queueEntry"]>;
export type QueueEntrySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    facilityId?: boolean;
    patientId?: boolean;
    appointmentId?: boolean;
    queueDate?: boolean;
    ticketNumber?: boolean;
    priority?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    calledAt?: boolean;
    completedAt?: boolean;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.QueueEntry$appointmentArgs<ExtArgs>;
}, ExtArgs["result"]["queueEntry"]>;
export type QueueEntrySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    facilityId?: boolean;
    patientId?: boolean;
    appointmentId?: boolean;
    queueDate?: boolean;
    ticketNumber?: boolean;
    priority?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    calledAt?: boolean;
    completedAt?: boolean;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.QueueEntry$appointmentArgs<ExtArgs>;
}, ExtArgs["result"]["queueEntry"]>;
export type QueueEntrySelectScalar = {
    id?: boolean;
    facilityId?: boolean;
    patientId?: boolean;
    appointmentId?: boolean;
    queueDate?: boolean;
    ticketNumber?: boolean;
    priority?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    calledAt?: boolean;
    completedAt?: boolean;
};
export type QueueEntryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "facilityId" | "patientId" | "appointmentId" | "queueDate" | "ticketNumber" | "priority" | "status" | "checkedInAt" | "calledAt" | "completedAt", ExtArgs["result"]["queueEntry"]>;
export type QueueEntryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.QueueEntry$appointmentArgs<ExtArgs>;
};
export type QueueEntryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.QueueEntry$appointmentArgs<ExtArgs>;
};
export type QueueEntryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    appointment?: boolean | Prisma.QueueEntry$appointmentArgs<ExtArgs>;
};
export type $QueueEntryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "QueueEntry";
    objects: {
        facility: Prisma.$FacilityPayload<ExtArgs>;
        patient: Prisma.$PatientProfilePayload<ExtArgs>;
        appointment: Prisma.$AppointmentPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        facilityId: string;
        patientId: string;
        appointmentId: string | null;
        queueDate: Date;
        ticketNumber: number;
        priority: $Enums.Priority;
        status: $Enums.QueueStatus;
        checkedInAt: Date;
        calledAt: Date | null;
        completedAt: Date | null;
    }, ExtArgs["result"]["queueEntry"]>;
    composites: {};
};
export type QueueEntryGetPayload<S extends boolean | null | undefined | QueueEntryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload, S>;
export type QueueEntryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<QueueEntryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: QueueEntryCountAggregateInputType | true;
};
export interface QueueEntryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['QueueEntry'];
        meta: {
            name: 'QueueEntry';
        };
    };
    findUnique<T extends QueueEntryFindUniqueArgs>(args: Prisma.SelectSubset<T, QueueEntryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends QueueEntryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, QueueEntryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends QueueEntryFindFirstArgs>(args?: Prisma.SelectSubset<T, QueueEntryFindFirstArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends QueueEntryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, QueueEntryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends QueueEntryFindManyArgs>(args?: Prisma.SelectSubset<T, QueueEntryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends QueueEntryCreateArgs>(args: Prisma.SelectSubset<T, QueueEntryCreateArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends QueueEntryCreateManyArgs>(args?: Prisma.SelectSubset<T, QueueEntryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends QueueEntryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, QueueEntryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends QueueEntryDeleteArgs>(args: Prisma.SelectSubset<T, QueueEntryDeleteArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends QueueEntryUpdateArgs>(args: Prisma.SelectSubset<T, QueueEntryUpdateArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends QueueEntryDeleteManyArgs>(args?: Prisma.SelectSubset<T, QueueEntryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends QueueEntryUpdateManyArgs>(args: Prisma.SelectSubset<T, QueueEntryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends QueueEntryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, QueueEntryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends QueueEntryUpsertArgs>(args: Prisma.SelectSubset<T, QueueEntryUpsertArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends QueueEntryCountArgs>(args?: Prisma.Subset<T, QueueEntryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], QueueEntryCountAggregateOutputType> : number>;
    aggregate<T extends QueueEntryAggregateArgs>(args: Prisma.Subset<T, QueueEntryAggregateArgs>): Prisma.PrismaPromise<GetQueueEntryAggregateType<T>>;
    groupBy<T extends QueueEntryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: QueueEntryGroupByArgs['orderBy'];
    } : {
        orderBy?: QueueEntryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, QueueEntryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQueueEntryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: QueueEntryFieldRefs;
}
export interface Prisma__QueueEntryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    facility<T extends Prisma.FacilityDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FacilityDefaultArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    patient<T extends Prisma.PatientProfileDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientProfileDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    appointment<T extends Prisma.QueueEntry$appointmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QueueEntry$appointmentArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface QueueEntryFieldRefs {
    readonly id: Prisma.FieldRef<"QueueEntry", 'String'>;
    readonly facilityId: Prisma.FieldRef<"QueueEntry", 'String'>;
    readonly patientId: Prisma.FieldRef<"QueueEntry", 'String'>;
    readonly appointmentId: Prisma.FieldRef<"QueueEntry", 'String'>;
    readonly queueDate: Prisma.FieldRef<"QueueEntry", 'DateTime'>;
    readonly ticketNumber: Prisma.FieldRef<"QueueEntry", 'Int'>;
    readonly priority: Prisma.FieldRef<"QueueEntry", 'Priority'>;
    readonly status: Prisma.FieldRef<"QueueEntry", 'QueueStatus'>;
    readonly checkedInAt: Prisma.FieldRef<"QueueEntry", 'DateTime'>;
    readonly calledAt: Prisma.FieldRef<"QueueEntry", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"QueueEntry", 'DateTime'>;
}
export type QueueEntryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    where: Prisma.QueueEntryWhereUniqueInput;
};
export type QueueEntryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    where: Prisma.QueueEntryWhereUniqueInput;
};
export type QueueEntryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QueueEntryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QueueEntryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type QueueEntryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QueueEntryCreateInput, Prisma.QueueEntryUncheckedCreateInput>;
};
export type QueueEntryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.QueueEntryCreateManyInput | Prisma.QueueEntryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type QueueEntryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    data: Prisma.QueueEntryCreateManyInput | Prisma.QueueEntryCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.QueueEntryIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type QueueEntryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QueueEntryUpdateInput, Prisma.QueueEntryUncheckedUpdateInput>;
    where: Prisma.QueueEntryWhereUniqueInput;
};
export type QueueEntryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.QueueEntryUpdateManyMutationInput, Prisma.QueueEntryUncheckedUpdateManyInput>;
    where?: Prisma.QueueEntryWhereInput;
    limit?: number;
};
export type QueueEntryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.QueueEntryUpdateManyMutationInput, Prisma.QueueEntryUncheckedUpdateManyInput>;
    where?: Prisma.QueueEntryWhereInput;
    limit?: number;
    include?: Prisma.QueueEntryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type QueueEntryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    where: Prisma.QueueEntryWhereUniqueInput;
    create: Prisma.XOR<Prisma.QueueEntryCreateInput, Prisma.QueueEntryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.QueueEntryUpdateInput, Prisma.QueueEntryUncheckedUpdateInput>;
};
export type QueueEntryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    where: Prisma.QueueEntryWhereUniqueInput;
};
export type QueueEntryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueEntryWhereInput;
    limit?: number;
};
export type QueueEntry$appointmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where?: Prisma.AppointmentWhereInput;
};
export type QueueEntryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
};
