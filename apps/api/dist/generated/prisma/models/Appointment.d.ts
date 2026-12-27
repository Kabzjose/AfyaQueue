import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AppointmentModel = runtime.Types.Result.DefaultSelection<Prisma.$AppointmentPayload>;
export type AggregateAppointment = {
    _count: AppointmentCountAggregateOutputType | null;
    _min: AppointmentMinAggregateOutputType | null;
    _max: AppointmentMaxAggregateOutputType | null;
};
export type AppointmentMinAggregateOutputType = {
    id: string | null;
    patientId: string | null;
    facilityId: string | null;
    staffId: string | null;
    startsAt: Date | null;
    status: $Enums.AppointmentStatus | null;
    createdAt: Date | null;
};
export type AppointmentMaxAggregateOutputType = {
    id: string | null;
    patientId: string | null;
    facilityId: string | null;
    staffId: string | null;
    startsAt: Date | null;
    status: $Enums.AppointmentStatus | null;
    createdAt: Date | null;
};
export type AppointmentCountAggregateOutputType = {
    id: number;
    patientId: number;
    facilityId: number;
    staffId: number;
    startsAt: number;
    status: number;
    createdAt: number;
    _all: number;
};
export type AppointmentMinAggregateInputType = {
    id?: true;
    patientId?: true;
    facilityId?: true;
    staffId?: true;
    startsAt?: true;
    status?: true;
    createdAt?: true;
};
export type AppointmentMaxAggregateInputType = {
    id?: true;
    patientId?: true;
    facilityId?: true;
    staffId?: true;
    startsAt?: true;
    status?: true;
    createdAt?: true;
};
export type AppointmentCountAggregateInputType = {
    id?: true;
    patientId?: true;
    facilityId?: true;
    staffId?: true;
    startsAt?: true;
    status?: true;
    createdAt?: true;
    _all?: true;
};
export type AppointmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
    orderBy?: Prisma.AppointmentOrderByWithRelationInput | Prisma.AppointmentOrderByWithRelationInput[];
    cursor?: Prisma.AppointmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AppointmentCountAggregateInputType;
    _min?: AppointmentMinAggregateInputType;
    _max?: AppointmentMaxAggregateInputType;
};
export type GetAppointmentAggregateType<T extends AppointmentAggregateArgs> = {
    [P in keyof T & keyof AggregateAppointment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAppointment[P]> : Prisma.GetScalarType<T[P], AggregateAppointment[P]>;
};
export type AppointmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
    orderBy?: Prisma.AppointmentOrderByWithAggregationInput | Prisma.AppointmentOrderByWithAggregationInput[];
    by: Prisma.AppointmentScalarFieldEnum[] | Prisma.AppointmentScalarFieldEnum;
    having?: Prisma.AppointmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AppointmentCountAggregateInputType | true;
    _min?: AppointmentMinAggregateInputType;
    _max?: AppointmentMaxAggregateInputType;
};
export type AppointmentGroupByOutputType = {
    id: string;
    patientId: string;
    facilityId: string;
    staffId: string;
    startsAt: Date;
    status: $Enums.AppointmentStatus;
    createdAt: Date;
    _count: AppointmentCountAggregateOutputType | null;
    _min: AppointmentMinAggregateOutputType | null;
    _max: AppointmentMaxAggregateOutputType | null;
};
export type GetAppointmentGroupByPayload<T extends AppointmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AppointmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AppointmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AppointmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AppointmentGroupByOutputType[P]>;
}>>;
export type AppointmentWhereInput = {
    AND?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    OR?: Prisma.AppointmentWhereInput[];
    NOT?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    id?: Prisma.StringFilter<"Appointment"> | string;
    patientId?: Prisma.StringFilter<"Appointment"> | string;
    facilityId?: Prisma.StringFilter<"Appointment"> | string;
    staffId?: Prisma.StringFilter<"Appointment"> | string;
    startsAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    status?: Prisma.EnumAppointmentStatusFilter<"Appointment"> | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    patient?: Prisma.XOR<Prisma.PatientProfileScalarRelationFilter, Prisma.PatientProfileWhereInput>;
    facility?: Prisma.XOR<Prisma.FacilityScalarRelationFilter, Prisma.FacilityWhereInput>;
    staff?: Prisma.XOR<Prisma.StaffScalarRelationFilter, Prisma.StaffWhereInput>;
    queueEntry?: Prisma.XOR<Prisma.QueueEntryNullableScalarRelationFilter, Prisma.QueueEntryWhereInput> | null;
    notifications?: Prisma.NotificationListRelationFilter;
};
export type AppointmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    patient?: Prisma.PatientProfileOrderByWithRelationInput;
    facility?: Prisma.FacilityOrderByWithRelationInput;
    staff?: Prisma.StaffOrderByWithRelationInput;
    queueEntry?: Prisma.QueueEntryOrderByWithRelationInput;
    notifications?: Prisma.NotificationOrderByRelationAggregateInput;
};
export type AppointmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    OR?: Prisma.AppointmentWhereInput[];
    NOT?: Prisma.AppointmentWhereInput | Prisma.AppointmentWhereInput[];
    patientId?: Prisma.StringFilter<"Appointment"> | string;
    facilityId?: Prisma.StringFilter<"Appointment"> | string;
    staffId?: Prisma.StringFilter<"Appointment"> | string;
    startsAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    status?: Prisma.EnumAppointmentStatusFilter<"Appointment"> | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    patient?: Prisma.XOR<Prisma.PatientProfileScalarRelationFilter, Prisma.PatientProfileWhereInput>;
    facility?: Prisma.XOR<Prisma.FacilityScalarRelationFilter, Prisma.FacilityWhereInput>;
    staff?: Prisma.XOR<Prisma.StaffScalarRelationFilter, Prisma.StaffWhereInput>;
    queueEntry?: Prisma.XOR<Prisma.QueueEntryNullableScalarRelationFilter, Prisma.QueueEntryWhereInput> | null;
    notifications?: Prisma.NotificationListRelationFilter;
}, "id">;
export type AppointmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AppointmentCountOrderByAggregateInput;
    _max?: Prisma.AppointmentMaxOrderByAggregateInput;
    _min?: Prisma.AppointmentMinOrderByAggregateInput;
};
export type AppointmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.AppointmentScalarWhereWithAggregatesInput | Prisma.AppointmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.AppointmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AppointmentScalarWhereWithAggregatesInput | Prisma.AppointmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    patientId?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    facilityId?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    staffId?: Prisma.StringWithAggregatesFilter<"Appointment"> | string;
    startsAt?: Prisma.DateTimeWithAggregatesFilter<"Appointment"> | Date | string;
    status?: Prisma.EnumAppointmentStatusWithAggregatesFilter<"Appointment"> | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Appointment"> | Date | string;
};
export type AppointmentCreateInput = {
    id?: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    patient: Prisma.PatientProfileCreateNestedOneWithoutAppointmentsInput;
    facility: Prisma.FacilityCreateNestedOneWithoutAppointmentsInput;
    staff: Prisma.StaffCreateNestedOneWithoutAppointmentsInput;
    queueEntry?: Prisma.QueueEntryCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateInput = {
    id?: string;
    patientId: string;
    facilityId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutAppointmentsNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutAppointmentsNestedInput;
    staff?: Prisma.StaffUpdateOneRequiredWithoutAppointmentsNestedInput;
    queueEntry?: Prisma.QueueEntryUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentCreateManyInput = {
    id?: string;
    patientId: string;
    facilityId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
};
export type AppointmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AppointmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AppointmentListRelationFilter = {
    every?: Prisma.AppointmentWhereInput;
    some?: Prisma.AppointmentWhereInput;
    none?: Prisma.AppointmentWhereInput;
};
export type AppointmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AppointmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AppointmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AppointmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    patientId?: Prisma.SortOrder;
    facilityId?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    startsAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AppointmentNullableScalarRelationFilter = {
    is?: Prisma.AppointmentWhereInput | null;
    isNot?: Prisma.AppointmentWhereInput | null;
};
export type AppointmentScalarRelationFilter = {
    is?: Prisma.AppointmentWhereInput;
    isNot?: Prisma.AppointmentWhereInput;
};
export type AppointmentCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutPatientInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput | Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput> | Prisma.AppointmentCreateWithoutPatientInput[] | Prisma.AppointmentUncheckedCreateWithoutPatientInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutPatientInput | Prisma.AppointmentCreateOrConnectWithoutPatientInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutPatientInput[];
    createMany?: Prisma.AppointmentCreateManyPatientInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutPatientInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput | Prisma.AppointmentUpdateManyWithWhereWithoutPatientInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentCreateNestedManyWithoutFacilityInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutFacilityInput, Prisma.AppointmentUncheckedCreateWithoutFacilityInput> | Prisma.AppointmentCreateWithoutFacilityInput[] | Prisma.AppointmentUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutFacilityInput | Prisma.AppointmentCreateOrConnectWithoutFacilityInput[];
    createMany?: Prisma.AppointmentCreateManyFacilityInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutFacilityInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutFacilityInput, Prisma.AppointmentUncheckedCreateWithoutFacilityInput> | Prisma.AppointmentCreateWithoutFacilityInput[] | Prisma.AppointmentUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutFacilityInput | Prisma.AppointmentCreateOrConnectWithoutFacilityInput[];
    createMany?: Prisma.AppointmentCreateManyFacilityInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutFacilityNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutFacilityInput, Prisma.AppointmentUncheckedCreateWithoutFacilityInput> | Prisma.AppointmentCreateWithoutFacilityInput[] | Prisma.AppointmentUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutFacilityInput | Prisma.AppointmentCreateOrConnectWithoutFacilityInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutFacilityInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutFacilityInput[];
    createMany?: Prisma.AppointmentCreateManyFacilityInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutFacilityInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutFacilityInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutFacilityInput | Prisma.AppointmentUpdateManyWithWhereWithoutFacilityInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutFacilityNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutFacilityInput, Prisma.AppointmentUncheckedCreateWithoutFacilityInput> | Prisma.AppointmentCreateWithoutFacilityInput[] | Prisma.AppointmentUncheckedCreateWithoutFacilityInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutFacilityInput | Prisma.AppointmentCreateOrConnectWithoutFacilityInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutFacilityInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutFacilityInput[];
    createMany?: Prisma.AppointmentCreateManyFacilityInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutFacilityInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutFacilityInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutFacilityInput | Prisma.AppointmentUpdateManyWithWhereWithoutFacilityInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentCreateNestedManyWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutStaffInput, Prisma.AppointmentUncheckedCreateWithoutStaffInput> | Prisma.AppointmentCreateWithoutStaffInput[] | Prisma.AppointmentUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutStaffInput | Prisma.AppointmentCreateOrConnectWithoutStaffInput[];
    createMany?: Prisma.AppointmentCreateManyStaffInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUncheckedCreateNestedManyWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutStaffInput, Prisma.AppointmentUncheckedCreateWithoutStaffInput> | Prisma.AppointmentCreateWithoutStaffInput[] | Prisma.AppointmentUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutStaffInput | Prisma.AppointmentCreateOrConnectWithoutStaffInput[];
    createMany?: Prisma.AppointmentCreateManyStaffInputEnvelope;
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
};
export type AppointmentUpdateManyWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutStaffInput, Prisma.AppointmentUncheckedCreateWithoutStaffInput> | Prisma.AppointmentCreateWithoutStaffInput[] | Prisma.AppointmentUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutStaffInput | Prisma.AppointmentCreateOrConnectWithoutStaffInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutStaffInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutStaffInput[];
    createMany?: Prisma.AppointmentCreateManyStaffInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutStaffInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutStaffInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutStaffInput | Prisma.AppointmentUpdateManyWithWhereWithoutStaffInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type AppointmentUncheckedUpdateManyWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutStaffInput, Prisma.AppointmentUncheckedCreateWithoutStaffInput> | Prisma.AppointmentCreateWithoutStaffInput[] | Prisma.AppointmentUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutStaffInput | Prisma.AppointmentCreateOrConnectWithoutStaffInput[];
    upsert?: Prisma.AppointmentUpsertWithWhereUniqueWithoutStaffInput | Prisma.AppointmentUpsertWithWhereUniqueWithoutStaffInput[];
    createMany?: Prisma.AppointmentCreateManyStaffInputEnvelope;
    set?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    disconnect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    delete?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    connect?: Prisma.AppointmentWhereUniqueInput | Prisma.AppointmentWhereUniqueInput[];
    update?: Prisma.AppointmentUpdateWithWhereUniqueWithoutStaffInput | Prisma.AppointmentUpdateWithWhereUniqueWithoutStaffInput[];
    updateMany?: Prisma.AppointmentUpdateManyWithWhereWithoutStaffInput | Prisma.AppointmentUpdateManyWithWhereWithoutStaffInput[];
    deleteMany?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
};
export type EnumAppointmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.AppointmentStatus;
};
export type AppointmentCreateNestedOneWithoutQueueEntryInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutQueueEntryInput, Prisma.AppointmentUncheckedCreateWithoutQueueEntryInput>;
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutQueueEntryInput;
    connect?: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentUpdateOneWithoutQueueEntryNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutQueueEntryInput, Prisma.AppointmentUncheckedCreateWithoutQueueEntryInput>;
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutQueueEntryInput;
    upsert?: Prisma.AppointmentUpsertWithoutQueueEntryInput;
    disconnect?: Prisma.AppointmentWhereInput | boolean;
    delete?: Prisma.AppointmentWhereInput | boolean;
    connect?: Prisma.AppointmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AppointmentUpdateToOneWithWhereWithoutQueueEntryInput, Prisma.AppointmentUpdateWithoutQueueEntryInput>, Prisma.AppointmentUncheckedUpdateWithoutQueueEntryInput>;
};
export type AppointmentCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutNotificationsInput, Prisma.AppointmentUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.AppointmentCreateWithoutNotificationsInput, Prisma.AppointmentUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.AppointmentCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.AppointmentUpsertWithoutNotificationsInput;
    connect?: Prisma.AppointmentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AppointmentUpdateToOneWithWhereWithoutNotificationsInput, Prisma.AppointmentUpdateWithoutNotificationsInput>, Prisma.AppointmentUncheckedUpdateWithoutNotificationsInput>;
};
export type AppointmentCreateWithoutPatientInput = {
    id?: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    facility: Prisma.FacilityCreateNestedOneWithoutAppointmentsInput;
    staff: Prisma.StaffCreateNestedOneWithoutAppointmentsInput;
    queueEntry?: Prisma.QueueEntryCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutPatientInput = {
    id?: string;
    facilityId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutPatientInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput>;
};
export type AppointmentCreateManyPatientInputEnvelope = {
    data: Prisma.AppointmentCreateManyPatientInput | Prisma.AppointmentCreateManyPatientInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutPatientInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutPatientInput, Prisma.AppointmentUncheckedUpdateWithoutPatientInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutPatientInput, Prisma.AppointmentUncheckedCreateWithoutPatientInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutPatientInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutPatientInput, Prisma.AppointmentUncheckedUpdateWithoutPatientInput>;
};
export type AppointmentUpdateManyWithWhereWithoutPatientInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutPatientInput>;
};
export type AppointmentScalarWhereInput = {
    AND?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
    OR?: Prisma.AppointmentScalarWhereInput[];
    NOT?: Prisma.AppointmentScalarWhereInput | Prisma.AppointmentScalarWhereInput[];
    id?: Prisma.StringFilter<"Appointment"> | string;
    patientId?: Prisma.StringFilter<"Appointment"> | string;
    facilityId?: Prisma.StringFilter<"Appointment"> | string;
    staffId?: Prisma.StringFilter<"Appointment"> | string;
    startsAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
    status?: Prisma.EnumAppointmentStatusFilter<"Appointment"> | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFilter<"Appointment"> | Date | string;
};
export type AppointmentCreateWithoutFacilityInput = {
    id?: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    patient: Prisma.PatientProfileCreateNestedOneWithoutAppointmentsInput;
    staff: Prisma.StaffCreateNestedOneWithoutAppointmentsInput;
    queueEntry?: Prisma.QueueEntryCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutFacilityInput = {
    id?: string;
    patientId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutFacilityInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutFacilityInput, Prisma.AppointmentUncheckedCreateWithoutFacilityInput>;
};
export type AppointmentCreateManyFacilityInputEnvelope = {
    data: Prisma.AppointmentCreateManyFacilityInput | Prisma.AppointmentCreateManyFacilityInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutFacilityInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutFacilityInput, Prisma.AppointmentUncheckedUpdateWithoutFacilityInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutFacilityInput, Prisma.AppointmentUncheckedCreateWithoutFacilityInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutFacilityInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutFacilityInput, Prisma.AppointmentUncheckedUpdateWithoutFacilityInput>;
};
export type AppointmentUpdateManyWithWhereWithoutFacilityInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutFacilityInput>;
};
export type AppointmentCreateWithoutStaffInput = {
    id?: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    patient: Prisma.PatientProfileCreateNestedOneWithoutAppointmentsInput;
    facility: Prisma.FacilityCreateNestedOneWithoutAppointmentsInput;
    queueEntry?: Prisma.QueueEntryCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutStaffInput = {
    id?: string;
    patientId: string;
    facilityId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedCreateNestedOneWithoutAppointmentInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutStaffInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutStaffInput, Prisma.AppointmentUncheckedCreateWithoutStaffInput>;
};
export type AppointmentCreateManyStaffInputEnvelope = {
    data: Prisma.AppointmentCreateManyStaffInput | Prisma.AppointmentCreateManyStaffInput[];
    skipDuplicates?: boolean;
};
export type AppointmentUpsertWithWhereUniqueWithoutStaffInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutStaffInput, Prisma.AppointmentUncheckedUpdateWithoutStaffInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutStaffInput, Prisma.AppointmentUncheckedCreateWithoutStaffInput>;
};
export type AppointmentUpdateWithWhereUniqueWithoutStaffInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutStaffInput, Prisma.AppointmentUncheckedUpdateWithoutStaffInput>;
};
export type AppointmentUpdateManyWithWhereWithoutStaffInput = {
    where: Prisma.AppointmentScalarWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyWithoutStaffInput>;
};
export type AppointmentCreateWithoutQueueEntryInput = {
    id?: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    patient: Prisma.PatientProfileCreateNestedOneWithoutAppointmentsInput;
    facility: Prisma.FacilityCreateNestedOneWithoutAppointmentsInput;
    staff: Prisma.StaffCreateNestedOneWithoutAppointmentsInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutQueueEntryInput = {
    id?: string;
    patientId: string;
    facilityId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutQueueEntryInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutQueueEntryInput, Prisma.AppointmentUncheckedCreateWithoutQueueEntryInput>;
};
export type AppointmentUpsertWithoutQueueEntryInput = {
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutQueueEntryInput, Prisma.AppointmentUncheckedUpdateWithoutQueueEntryInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutQueueEntryInput, Prisma.AppointmentUncheckedCreateWithoutQueueEntryInput>;
    where?: Prisma.AppointmentWhereInput;
};
export type AppointmentUpdateToOneWithWhereWithoutQueueEntryInput = {
    where?: Prisma.AppointmentWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutQueueEntryInput, Prisma.AppointmentUncheckedUpdateWithoutQueueEntryInput>;
};
export type AppointmentUpdateWithoutQueueEntryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutAppointmentsNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutAppointmentsNestedInput;
    staff?: Prisma.StaffUpdateOneRequiredWithoutAppointmentsNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutQueueEntryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentCreateWithoutNotificationsInput = {
    id?: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    patient: Prisma.PatientProfileCreateNestedOneWithoutAppointmentsInput;
    facility: Prisma.FacilityCreateNestedOneWithoutAppointmentsInput;
    staff: Prisma.StaffCreateNestedOneWithoutAppointmentsInput;
    queueEntry?: Prisma.QueueEntryCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentUncheckedCreateWithoutNotificationsInput = {
    id?: string;
    patientId: string;
    facilityId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedCreateNestedOneWithoutAppointmentInput;
};
export type AppointmentCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutNotificationsInput, Prisma.AppointmentUncheckedCreateWithoutNotificationsInput>;
};
export type AppointmentUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.AppointmentUpdateWithoutNotificationsInput, Prisma.AppointmentUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.AppointmentCreateWithoutNotificationsInput, Prisma.AppointmentUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.AppointmentWhereInput;
};
export type AppointmentUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.AppointmentWhereInput;
    data: Prisma.XOR<Prisma.AppointmentUpdateWithoutNotificationsInput, Prisma.AppointmentUncheckedUpdateWithoutNotificationsInput>;
};
export type AppointmentUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutAppointmentsNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutAppointmentsNestedInput;
    staff?: Prisma.StaffUpdateOneRequiredWithoutAppointmentsNestedInput;
    queueEntry?: Prisma.QueueEntryUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedUpdateOneWithoutAppointmentNestedInput;
};
export type AppointmentCreateManyPatientInput = {
    id?: string;
    facilityId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
};
export type AppointmentUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutAppointmentsNestedInput;
    staff?: Prisma.StaffUpdateOneRequiredWithoutAppointmentsNestedInput;
    queueEntry?: Prisma.QueueEntryUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutPatientInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AppointmentCreateManyFacilityInput = {
    id?: string;
    patientId: string;
    staffId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
};
export type AppointmentUpdateWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutAppointmentsNestedInput;
    staff?: Prisma.StaffUpdateOneRequiredWithoutAppointmentsNestedInput;
    queueEntry?: Prisma.QueueEntryUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutFacilityInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AppointmentCreateManyStaffInput = {
    id?: string;
    patientId: string;
    facilityId: string;
    startsAt: Date | string;
    status?: $Enums.AppointmentStatus;
    createdAt?: Date | string;
};
export type AppointmentUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    patient?: Prisma.PatientProfileUpdateOneRequiredWithoutAppointmentsNestedInput;
    facility?: Prisma.FacilityUpdateOneRequiredWithoutAppointmentsNestedInput;
    queueEntry?: Prisma.QueueEntryUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    queueEntry?: Prisma.QueueEntryUncheckedUpdateOneWithoutAppointmentNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutAppointmentNestedInput;
};
export type AppointmentUncheckedUpdateManyWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    patientId?: Prisma.StringFieldUpdateOperationsInput | string;
    facilityId?: Prisma.StringFieldUpdateOperationsInput | string;
    startsAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumAppointmentStatusFieldUpdateOperationsInput | $Enums.AppointmentStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AppointmentCountOutputType = {
    notifications: number;
};
export type AppointmentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    notifications?: boolean | AppointmentCountOutputTypeCountNotificationsArgs;
};
export type AppointmentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentCountOutputTypeSelect<ExtArgs> | null;
};
export type AppointmentCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationWhereInput;
};
export type AppointmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    patientId?: boolean;
    facilityId?: boolean;
    staffId?: boolean;
    startsAt?: boolean;
    status?: boolean;
    createdAt?: boolean;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
    queueEntry?: boolean | Prisma.Appointment$queueEntryArgs<ExtArgs>;
    notifications?: boolean | Prisma.Appointment$notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.AppointmentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["appointment"]>;
export type AppointmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    patientId?: boolean;
    facilityId?: boolean;
    staffId?: boolean;
    startsAt?: boolean;
    status?: boolean;
    createdAt?: boolean;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["appointment"]>;
export type AppointmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    patientId?: boolean;
    facilityId?: boolean;
    staffId?: boolean;
    startsAt?: boolean;
    status?: boolean;
    createdAt?: boolean;
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["appointment"]>;
export type AppointmentSelectScalar = {
    id?: boolean;
    patientId?: boolean;
    facilityId?: boolean;
    staffId?: boolean;
    startsAt?: boolean;
    status?: boolean;
    createdAt?: boolean;
};
export type AppointmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "patientId" | "facilityId" | "staffId" | "startsAt" | "status" | "createdAt", ExtArgs["result"]["appointment"]>;
export type AppointmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
    queueEntry?: boolean | Prisma.Appointment$queueEntryArgs<ExtArgs>;
    notifications?: boolean | Prisma.Appointment$notificationsArgs<ExtArgs>;
    _count?: boolean | Prisma.AppointmentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AppointmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
};
export type AppointmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    patient?: boolean | Prisma.PatientProfileDefaultArgs<ExtArgs>;
    facility?: boolean | Prisma.FacilityDefaultArgs<ExtArgs>;
    staff?: boolean | Prisma.StaffDefaultArgs<ExtArgs>;
};
export type $AppointmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Appointment";
    objects: {
        patient: Prisma.$PatientProfilePayload<ExtArgs>;
        facility: Prisma.$FacilityPayload<ExtArgs>;
        staff: Prisma.$StaffPayload<ExtArgs>;
        queueEntry: Prisma.$QueueEntryPayload<ExtArgs> | null;
        notifications: Prisma.$NotificationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        patientId: string;
        facilityId: string;
        staffId: string;
        startsAt: Date;
        status: $Enums.AppointmentStatus;
        createdAt: Date;
    }, ExtArgs["result"]["appointment"]>;
    composites: {};
};
export type AppointmentGetPayload<S extends boolean | null | undefined | AppointmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AppointmentPayload, S>;
export type AppointmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AppointmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AppointmentCountAggregateInputType | true;
};
export interface AppointmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Appointment'];
        meta: {
            name: 'Appointment';
        };
    };
    findUnique<T extends AppointmentFindUniqueArgs>(args: Prisma.SelectSubset<T, AppointmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AppointmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AppointmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AppointmentFindFirstArgs>(args?: Prisma.SelectSubset<T, AppointmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AppointmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AppointmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AppointmentFindManyArgs>(args?: Prisma.SelectSubset<T, AppointmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AppointmentCreateArgs>(args: Prisma.SelectSubset<T, AppointmentCreateArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AppointmentCreateManyArgs>(args?: Prisma.SelectSubset<T, AppointmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AppointmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AppointmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AppointmentDeleteArgs>(args: Prisma.SelectSubset<T, AppointmentDeleteArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AppointmentUpdateArgs>(args: Prisma.SelectSubset<T, AppointmentUpdateArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AppointmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, AppointmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AppointmentUpdateManyArgs>(args: Prisma.SelectSubset<T, AppointmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AppointmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AppointmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AppointmentUpsertArgs>(args: Prisma.SelectSubset<T, AppointmentUpsertArgs<ExtArgs>>): Prisma.Prisma__AppointmentClient<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AppointmentCountArgs>(args?: Prisma.Subset<T, AppointmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AppointmentCountAggregateOutputType> : number>;
    aggregate<T extends AppointmentAggregateArgs>(args: Prisma.Subset<T, AppointmentAggregateArgs>): Prisma.PrismaPromise<GetAppointmentAggregateType<T>>;
    groupBy<T extends AppointmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AppointmentGroupByArgs['orderBy'];
    } : {
        orderBy?: AppointmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AppointmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAppointmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AppointmentFieldRefs;
}
export interface Prisma__AppointmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    patient<T extends Prisma.PatientProfileDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PatientProfileDefaultArgs<ExtArgs>>): Prisma.Prisma__PatientProfileClient<runtime.Types.Result.GetResult<Prisma.$PatientProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    facility<T extends Prisma.FacilityDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FacilityDefaultArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    staff<T extends Prisma.StaffDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.StaffDefaultArgs<ExtArgs>>): Prisma.Prisma__StaffClient<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    queueEntry<T extends Prisma.Appointment$queueEntryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Appointment$queueEntryArgs<ExtArgs>>): Prisma.Prisma__QueueEntryClient<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    notifications<T extends Prisma.Appointment$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Appointment$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AppointmentFieldRefs {
    readonly id: Prisma.FieldRef<"Appointment", 'String'>;
    readonly patientId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly facilityId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly staffId: Prisma.FieldRef<"Appointment", 'String'>;
    readonly startsAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
    readonly status: Prisma.FieldRef<"Appointment", 'AppointmentStatus'>;
    readonly createdAt: Prisma.FieldRef<"Appointment", 'DateTime'>;
}
export type AppointmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AppointmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AppointmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AppointmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AppointmentCreateInput, Prisma.AppointmentUncheckedCreateInput>;
};
export type AppointmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AppointmentCreateManyInput | Prisma.AppointmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AppointmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    data: Prisma.AppointmentCreateManyInput | Prisma.AppointmentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AppointmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AppointmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AppointmentUpdateInput, Prisma.AppointmentUncheckedUpdateInput>;
    where: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyInput>;
    where?: Prisma.AppointmentWhereInput;
    limit?: number;
};
export type AppointmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AppointmentUpdateManyMutationInput, Prisma.AppointmentUncheckedUpdateManyInput>;
    where?: Prisma.AppointmentWhereInput;
    limit?: number;
    include?: Prisma.AppointmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AppointmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where: Prisma.AppointmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AppointmentCreateInput, Prisma.AppointmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AppointmentUpdateInput, Prisma.AppointmentUncheckedUpdateInput>;
};
export type AppointmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
    where: Prisma.AppointmentWhereUniqueInput;
};
export type AppointmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
    limit?: number;
};
export type Appointment$queueEntryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.QueueEntrySelect<ExtArgs> | null;
    omit?: Prisma.QueueEntryOmit<ExtArgs> | null;
    include?: Prisma.QueueEntryInclude<ExtArgs> | null;
    where?: Prisma.QueueEntryWhereInput;
};
export type Appointment$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.NotificationSelect<ExtArgs> | null;
    omit?: Prisma.NotificationOmit<ExtArgs> | null;
    include?: Prisma.NotificationInclude<ExtArgs> | null;
    where?: Prisma.NotificationWhereInput;
    orderBy?: Prisma.NotificationOrderByWithRelationInput | Prisma.NotificationOrderByWithRelationInput[];
    cursor?: Prisma.NotificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationScalarFieldEnum | Prisma.NotificationScalarFieldEnum[];
};
export type AppointmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AppointmentSelect<ExtArgs> | null;
    omit?: Prisma.AppointmentOmit<ExtArgs> | null;
    include?: Prisma.AppointmentInclude<ExtArgs> | null;
};
