import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FacilityModel = runtime.Types.Result.DefaultSelection<Prisma.$FacilityPayload>;
export type AggregateFacility = {
    _count: FacilityCountAggregateOutputType | null;
    _min: FacilityMinAggregateOutputType | null;
    _max: FacilityMaxAggregateOutputType | null;
};
export type FacilityMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    county: string | null;
    address: string | null;
};
export type FacilityMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    county: string | null;
    address: string | null;
};
export type FacilityCountAggregateOutputType = {
    id: number;
    name: number;
    county: number;
    address: number;
    _all: number;
};
export type FacilityMinAggregateInputType = {
    id?: true;
    name?: true;
    county?: true;
    address?: true;
};
export type FacilityMaxAggregateInputType = {
    id?: true;
    name?: true;
    county?: true;
    address?: true;
};
export type FacilityCountAggregateInputType = {
    id?: true;
    name?: true;
    county?: true;
    address?: true;
    _all?: true;
};
export type FacilityAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FacilityWhereInput;
    orderBy?: Prisma.FacilityOrderByWithRelationInput | Prisma.FacilityOrderByWithRelationInput[];
    cursor?: Prisma.FacilityWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FacilityCountAggregateInputType;
    _min?: FacilityMinAggregateInputType;
    _max?: FacilityMaxAggregateInputType;
};
export type GetFacilityAggregateType<T extends FacilityAggregateArgs> = {
    [P in keyof T & keyof AggregateFacility]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFacility[P]> : Prisma.GetScalarType<T[P], AggregateFacility[P]>;
};
export type FacilityGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FacilityWhereInput;
    orderBy?: Prisma.FacilityOrderByWithAggregationInput | Prisma.FacilityOrderByWithAggregationInput[];
    by: Prisma.FacilityScalarFieldEnum[] | Prisma.FacilityScalarFieldEnum;
    having?: Prisma.FacilityScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FacilityCountAggregateInputType | true;
    _min?: FacilityMinAggregateInputType;
    _max?: FacilityMaxAggregateInputType;
};
export type FacilityGroupByOutputType = {
    id: string;
    name: string;
    county: string;
    address: string | null;
    _count: FacilityCountAggregateOutputType | null;
    _min: FacilityMinAggregateOutputType | null;
    _max: FacilityMaxAggregateOutputType | null;
};
export type GetFacilityGroupByPayload<T extends FacilityGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FacilityGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FacilityGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FacilityGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FacilityGroupByOutputType[P]>;
}>>;
export type FacilityWhereInput = {
    AND?: Prisma.FacilityWhereInput | Prisma.FacilityWhereInput[];
    OR?: Prisma.FacilityWhereInput[];
    NOT?: Prisma.FacilityWhereInput | Prisma.FacilityWhereInput[];
    id?: Prisma.StringFilter<"Facility"> | string;
    name?: Prisma.StringFilter<"Facility"> | string;
    county?: Prisma.StringFilter<"Facility"> | string;
    address?: Prisma.StringNullableFilter<"Facility"> | string | null;
    staff?: Prisma.StaffListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    queueEntries?: Prisma.QueueEntryListRelationFilter;
};
export type FacilityOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    county?: Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    staff?: Prisma.StaffOrderByRelationAggregateInput;
    appointments?: Prisma.AppointmentOrderByRelationAggregateInput;
    queueEntries?: Prisma.QueueEntryOrderByRelationAggregateInput;
};
export type FacilityWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.FacilityWhereInput | Prisma.FacilityWhereInput[];
    OR?: Prisma.FacilityWhereInput[];
    NOT?: Prisma.FacilityWhereInput | Prisma.FacilityWhereInput[];
    name?: Prisma.StringFilter<"Facility"> | string;
    county?: Prisma.StringFilter<"Facility"> | string;
    address?: Prisma.StringNullableFilter<"Facility"> | string | null;
    staff?: Prisma.StaffListRelationFilter;
    appointments?: Prisma.AppointmentListRelationFilter;
    queueEntries?: Prisma.QueueEntryListRelationFilter;
}, "id">;
export type FacilityOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    county?: Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.FacilityCountOrderByAggregateInput;
    _max?: Prisma.FacilityMaxOrderByAggregateInput;
    _min?: Prisma.FacilityMinOrderByAggregateInput;
};
export type FacilityScalarWhereWithAggregatesInput = {
    AND?: Prisma.FacilityScalarWhereWithAggregatesInput | Prisma.FacilityScalarWhereWithAggregatesInput[];
    OR?: Prisma.FacilityScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FacilityScalarWhereWithAggregatesInput | Prisma.FacilityScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Facility"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Facility"> | string;
    county?: Prisma.StringWithAggregatesFilter<"Facility"> | string;
    address?: Prisma.StringNullableWithAggregatesFilter<"Facility"> | string | null;
};
export type FacilityCreateInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    staff?: Prisma.StaffCreateNestedManyWithoutFacilityInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutFacilityInput;
    queueEntries?: Prisma.QueueEntryCreateNestedManyWithoutFacilityInput;
};
export type FacilityUncheckedCreateInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    staff?: Prisma.StaffUncheckedCreateNestedManyWithoutFacilityInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutFacilityInput;
    queueEntries?: Prisma.QueueEntryUncheckedCreateNestedManyWithoutFacilityInput;
};
export type FacilityUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    staff?: Prisma.StaffUpdateManyWithoutFacilityNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutFacilityNestedInput;
    queueEntries?: Prisma.QueueEntryUpdateManyWithoutFacilityNestedInput;
};
export type FacilityUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    staff?: Prisma.StaffUncheckedUpdateManyWithoutFacilityNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutFacilityNestedInput;
    queueEntries?: Prisma.QueueEntryUncheckedUpdateManyWithoutFacilityNestedInput;
};
export type FacilityCreateManyInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
};
export type FacilityUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FacilityUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type FacilityCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    county?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
};
export type FacilityMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    county?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
};
export type FacilityMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    county?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
};
export type FacilityScalarRelationFilter = {
    is?: Prisma.FacilityWhereInput;
    isNot?: Prisma.FacilityWhereInput;
};
export type FacilityCreateNestedOneWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.FacilityCreateWithoutStaffInput, Prisma.FacilityUncheckedCreateWithoutStaffInput>;
    connectOrCreate?: Prisma.FacilityCreateOrConnectWithoutStaffInput;
    connect?: Prisma.FacilityWhereUniqueInput;
};
export type FacilityUpdateOneRequiredWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.FacilityCreateWithoutStaffInput, Prisma.FacilityUncheckedCreateWithoutStaffInput>;
    connectOrCreate?: Prisma.FacilityCreateOrConnectWithoutStaffInput;
    upsert?: Prisma.FacilityUpsertWithoutStaffInput;
    connect?: Prisma.FacilityWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FacilityUpdateToOneWithWhereWithoutStaffInput, Prisma.FacilityUpdateWithoutStaffInput>, Prisma.FacilityUncheckedUpdateWithoutStaffInput>;
};
export type FacilityCreateNestedOneWithoutAppointmentsInput = {
    create?: Prisma.XOR<Prisma.FacilityCreateWithoutAppointmentsInput, Prisma.FacilityUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.FacilityCreateOrConnectWithoutAppointmentsInput;
    connect?: Prisma.FacilityWhereUniqueInput;
};
export type FacilityUpdateOneRequiredWithoutAppointmentsNestedInput = {
    create?: Prisma.XOR<Prisma.FacilityCreateWithoutAppointmentsInput, Prisma.FacilityUncheckedCreateWithoutAppointmentsInput>;
    connectOrCreate?: Prisma.FacilityCreateOrConnectWithoutAppointmentsInput;
    upsert?: Prisma.FacilityUpsertWithoutAppointmentsInput;
    connect?: Prisma.FacilityWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FacilityUpdateToOneWithWhereWithoutAppointmentsInput, Prisma.FacilityUpdateWithoutAppointmentsInput>, Prisma.FacilityUncheckedUpdateWithoutAppointmentsInput>;
};
export type FacilityCreateNestedOneWithoutQueueEntriesInput = {
    create?: Prisma.XOR<Prisma.FacilityCreateWithoutQueueEntriesInput, Prisma.FacilityUncheckedCreateWithoutQueueEntriesInput>;
    connectOrCreate?: Prisma.FacilityCreateOrConnectWithoutQueueEntriesInput;
    connect?: Prisma.FacilityWhereUniqueInput;
};
export type FacilityUpdateOneRequiredWithoutQueueEntriesNestedInput = {
    create?: Prisma.XOR<Prisma.FacilityCreateWithoutQueueEntriesInput, Prisma.FacilityUncheckedCreateWithoutQueueEntriesInput>;
    connectOrCreate?: Prisma.FacilityCreateOrConnectWithoutQueueEntriesInput;
    upsert?: Prisma.FacilityUpsertWithoutQueueEntriesInput;
    connect?: Prisma.FacilityWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FacilityUpdateToOneWithWhereWithoutQueueEntriesInput, Prisma.FacilityUpdateWithoutQueueEntriesInput>, Prisma.FacilityUncheckedUpdateWithoutQueueEntriesInput>;
};
export type FacilityCreateWithoutStaffInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutFacilityInput;
    queueEntries?: Prisma.QueueEntryCreateNestedManyWithoutFacilityInput;
};
export type FacilityUncheckedCreateWithoutStaffInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutFacilityInput;
    queueEntries?: Prisma.QueueEntryUncheckedCreateNestedManyWithoutFacilityInput;
};
export type FacilityCreateOrConnectWithoutStaffInput = {
    where: Prisma.FacilityWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacilityCreateWithoutStaffInput, Prisma.FacilityUncheckedCreateWithoutStaffInput>;
};
export type FacilityUpsertWithoutStaffInput = {
    update: Prisma.XOR<Prisma.FacilityUpdateWithoutStaffInput, Prisma.FacilityUncheckedUpdateWithoutStaffInput>;
    create: Prisma.XOR<Prisma.FacilityCreateWithoutStaffInput, Prisma.FacilityUncheckedCreateWithoutStaffInput>;
    where?: Prisma.FacilityWhereInput;
};
export type FacilityUpdateToOneWithWhereWithoutStaffInput = {
    where?: Prisma.FacilityWhereInput;
    data: Prisma.XOR<Prisma.FacilityUpdateWithoutStaffInput, Prisma.FacilityUncheckedUpdateWithoutStaffInput>;
};
export type FacilityUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    appointments?: Prisma.AppointmentUpdateManyWithoutFacilityNestedInput;
    queueEntries?: Prisma.QueueEntryUpdateManyWithoutFacilityNestedInput;
};
export type FacilityUncheckedUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutFacilityNestedInput;
    queueEntries?: Prisma.QueueEntryUncheckedUpdateManyWithoutFacilityNestedInput;
};
export type FacilityCreateWithoutAppointmentsInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    staff?: Prisma.StaffCreateNestedManyWithoutFacilityInput;
    queueEntries?: Prisma.QueueEntryCreateNestedManyWithoutFacilityInput;
};
export type FacilityUncheckedCreateWithoutAppointmentsInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    staff?: Prisma.StaffUncheckedCreateNestedManyWithoutFacilityInput;
    queueEntries?: Prisma.QueueEntryUncheckedCreateNestedManyWithoutFacilityInput;
};
export type FacilityCreateOrConnectWithoutAppointmentsInput = {
    where: Prisma.FacilityWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacilityCreateWithoutAppointmentsInput, Prisma.FacilityUncheckedCreateWithoutAppointmentsInput>;
};
export type FacilityUpsertWithoutAppointmentsInput = {
    update: Prisma.XOR<Prisma.FacilityUpdateWithoutAppointmentsInput, Prisma.FacilityUncheckedUpdateWithoutAppointmentsInput>;
    create: Prisma.XOR<Prisma.FacilityCreateWithoutAppointmentsInput, Prisma.FacilityUncheckedCreateWithoutAppointmentsInput>;
    where?: Prisma.FacilityWhereInput;
};
export type FacilityUpdateToOneWithWhereWithoutAppointmentsInput = {
    where?: Prisma.FacilityWhereInput;
    data: Prisma.XOR<Prisma.FacilityUpdateWithoutAppointmentsInput, Prisma.FacilityUncheckedUpdateWithoutAppointmentsInput>;
};
export type FacilityUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    staff?: Prisma.StaffUpdateManyWithoutFacilityNestedInput;
    queueEntries?: Prisma.QueueEntryUpdateManyWithoutFacilityNestedInput;
};
export type FacilityUncheckedUpdateWithoutAppointmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    staff?: Prisma.StaffUncheckedUpdateManyWithoutFacilityNestedInput;
    queueEntries?: Prisma.QueueEntryUncheckedUpdateManyWithoutFacilityNestedInput;
};
export type FacilityCreateWithoutQueueEntriesInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    staff?: Prisma.StaffCreateNestedManyWithoutFacilityInput;
    appointments?: Prisma.AppointmentCreateNestedManyWithoutFacilityInput;
};
export type FacilityUncheckedCreateWithoutQueueEntriesInput = {
    id?: string;
    name: string;
    county: string;
    address?: string | null;
    staff?: Prisma.StaffUncheckedCreateNestedManyWithoutFacilityInput;
    appointments?: Prisma.AppointmentUncheckedCreateNestedManyWithoutFacilityInput;
};
export type FacilityCreateOrConnectWithoutQueueEntriesInput = {
    where: Prisma.FacilityWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacilityCreateWithoutQueueEntriesInput, Prisma.FacilityUncheckedCreateWithoutQueueEntriesInput>;
};
export type FacilityUpsertWithoutQueueEntriesInput = {
    update: Prisma.XOR<Prisma.FacilityUpdateWithoutQueueEntriesInput, Prisma.FacilityUncheckedUpdateWithoutQueueEntriesInput>;
    create: Prisma.XOR<Prisma.FacilityCreateWithoutQueueEntriesInput, Prisma.FacilityUncheckedCreateWithoutQueueEntriesInput>;
    where?: Prisma.FacilityWhereInput;
};
export type FacilityUpdateToOneWithWhereWithoutQueueEntriesInput = {
    where?: Prisma.FacilityWhereInput;
    data: Prisma.XOR<Prisma.FacilityUpdateWithoutQueueEntriesInput, Prisma.FacilityUncheckedUpdateWithoutQueueEntriesInput>;
};
export type FacilityUpdateWithoutQueueEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    staff?: Prisma.StaffUpdateManyWithoutFacilityNestedInput;
    appointments?: Prisma.AppointmentUpdateManyWithoutFacilityNestedInput;
};
export type FacilityUncheckedUpdateWithoutQueueEntriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    county?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    staff?: Prisma.StaffUncheckedUpdateManyWithoutFacilityNestedInput;
    appointments?: Prisma.AppointmentUncheckedUpdateManyWithoutFacilityNestedInput;
};
export type FacilityCountOutputType = {
    staff: number;
    appointments: number;
    queueEntries: number;
};
export type FacilityCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staff?: boolean | FacilityCountOutputTypeCountStaffArgs;
    appointments?: boolean | FacilityCountOutputTypeCountAppointmentsArgs;
    queueEntries?: boolean | FacilityCountOutputTypeCountQueueEntriesArgs;
};
export type FacilityCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilityCountOutputTypeSelect<ExtArgs> | null;
};
export type FacilityCountOutputTypeCountStaffArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffWhereInput;
};
export type FacilityCountOutputTypeCountAppointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AppointmentWhereInput;
};
export type FacilityCountOutputTypeCountQueueEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QueueEntryWhereInput;
};
export type FacilitySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    county?: boolean;
    address?: boolean;
    staff?: boolean | Prisma.Facility$staffArgs<ExtArgs>;
    appointments?: boolean | Prisma.Facility$appointmentsArgs<ExtArgs>;
    queueEntries?: boolean | Prisma.Facility$queueEntriesArgs<ExtArgs>;
    _count?: boolean | Prisma.FacilityCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["facility"]>;
export type FacilitySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    county?: boolean;
    address?: boolean;
}, ExtArgs["result"]["facility"]>;
export type FacilitySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    county?: boolean;
    address?: boolean;
}, ExtArgs["result"]["facility"]>;
export type FacilitySelectScalar = {
    id?: boolean;
    name?: boolean;
    county?: boolean;
    address?: boolean;
};
export type FacilityOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "county" | "address", ExtArgs["result"]["facility"]>;
export type FacilityInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staff?: boolean | Prisma.Facility$staffArgs<ExtArgs>;
    appointments?: boolean | Prisma.Facility$appointmentsArgs<ExtArgs>;
    queueEntries?: boolean | Prisma.Facility$queueEntriesArgs<ExtArgs>;
    _count?: boolean | Prisma.FacilityCountOutputTypeDefaultArgs<ExtArgs>;
};
export type FacilityIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type FacilityIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $FacilityPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Facility";
    objects: {
        staff: Prisma.$StaffPayload<ExtArgs>[];
        appointments: Prisma.$AppointmentPayload<ExtArgs>[];
        queueEntries: Prisma.$QueueEntryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        county: string;
        address: string | null;
    }, ExtArgs["result"]["facility"]>;
    composites: {};
};
export type FacilityGetPayload<S extends boolean | null | undefined | FacilityDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FacilityPayload, S>;
export type FacilityCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FacilityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FacilityCountAggregateInputType | true;
};
export interface FacilityDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Facility'];
        meta: {
            name: 'Facility';
        };
    };
    findUnique<T extends FacilityFindUniqueArgs>(args: Prisma.SelectSubset<T, FacilityFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FacilityFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FacilityFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FacilityFindFirstArgs>(args?: Prisma.SelectSubset<T, FacilityFindFirstArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FacilityFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FacilityFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FacilityFindManyArgs>(args?: Prisma.SelectSubset<T, FacilityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FacilityCreateArgs>(args: Prisma.SelectSubset<T, FacilityCreateArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FacilityCreateManyArgs>(args?: Prisma.SelectSubset<T, FacilityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FacilityCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FacilityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FacilityDeleteArgs>(args: Prisma.SelectSubset<T, FacilityDeleteArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FacilityUpdateArgs>(args: Prisma.SelectSubset<T, FacilityUpdateArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FacilityDeleteManyArgs>(args?: Prisma.SelectSubset<T, FacilityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FacilityUpdateManyArgs>(args: Prisma.SelectSubset<T, FacilityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FacilityUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FacilityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FacilityUpsertArgs>(args: Prisma.SelectSubset<T, FacilityUpsertArgs<ExtArgs>>): Prisma.Prisma__FacilityClient<runtime.Types.Result.GetResult<Prisma.$FacilityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FacilityCountArgs>(args?: Prisma.Subset<T, FacilityCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FacilityCountAggregateOutputType> : number>;
    aggregate<T extends FacilityAggregateArgs>(args: Prisma.Subset<T, FacilityAggregateArgs>): Prisma.PrismaPromise<GetFacilityAggregateType<T>>;
    groupBy<T extends FacilityGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FacilityGroupByArgs['orderBy'];
    } : {
        orderBy?: FacilityGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FacilityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFacilityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FacilityFieldRefs;
}
export interface Prisma__FacilityClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    staff<T extends Prisma.Facility$staffArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Facility$staffArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    appointments<T extends Prisma.Facility$appointmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Facility$appointmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AppointmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    queueEntries<T extends Prisma.Facility$queueEntriesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Facility$queueEntriesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QueueEntryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FacilityFieldRefs {
    readonly id: Prisma.FieldRef<"Facility", 'String'>;
    readonly name: Prisma.FieldRef<"Facility", 'String'>;
    readonly county: Prisma.FieldRef<"Facility", 'String'>;
    readonly address: Prisma.FieldRef<"Facility", 'String'>;
}
export type FacilityFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where: Prisma.FacilityWhereUniqueInput;
};
export type FacilityFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where: Prisma.FacilityWhereUniqueInput;
};
export type FacilityFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where?: Prisma.FacilityWhereInput;
    orderBy?: Prisma.FacilityOrderByWithRelationInput | Prisma.FacilityOrderByWithRelationInput[];
    cursor?: Prisma.FacilityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FacilityScalarFieldEnum | Prisma.FacilityScalarFieldEnum[];
};
export type FacilityFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where?: Prisma.FacilityWhereInput;
    orderBy?: Prisma.FacilityOrderByWithRelationInput | Prisma.FacilityOrderByWithRelationInput[];
    cursor?: Prisma.FacilityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FacilityScalarFieldEnum | Prisma.FacilityScalarFieldEnum[];
};
export type FacilityFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where?: Prisma.FacilityWhereInput;
    orderBy?: Prisma.FacilityOrderByWithRelationInput | Prisma.FacilityOrderByWithRelationInput[];
    cursor?: Prisma.FacilityWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FacilityScalarFieldEnum | Prisma.FacilityScalarFieldEnum[];
};
export type FacilityCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FacilityCreateInput, Prisma.FacilityUncheckedCreateInput>;
};
export type FacilityCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FacilityCreateManyInput | Prisma.FacilityCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FacilityCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    data: Prisma.FacilityCreateManyInput | Prisma.FacilityCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FacilityUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FacilityUpdateInput, Prisma.FacilityUncheckedUpdateInput>;
    where: Prisma.FacilityWhereUniqueInput;
};
export type FacilityUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FacilityUpdateManyMutationInput, Prisma.FacilityUncheckedUpdateManyInput>;
    where?: Prisma.FacilityWhereInput;
    limit?: number;
};
export type FacilityUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FacilityUpdateManyMutationInput, Prisma.FacilityUncheckedUpdateManyInput>;
    where?: Prisma.FacilityWhereInput;
    limit?: number;
};
export type FacilityUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where: Prisma.FacilityWhereUniqueInput;
    create: Prisma.XOR<Prisma.FacilityCreateInput, Prisma.FacilityUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FacilityUpdateInput, Prisma.FacilityUncheckedUpdateInput>;
};
export type FacilityDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
    where: Prisma.FacilityWhereUniqueInput;
};
export type FacilityDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FacilityWhereInput;
    limit?: number;
};
export type Facility$staffArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Facility$appointmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Facility$queueEntriesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FacilityDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FacilitySelect<ExtArgs> | null;
    omit?: Prisma.FacilityOmit<ExtArgs> | null;
    include?: Prisma.FacilityInclude<ExtArgs> | null;
};
