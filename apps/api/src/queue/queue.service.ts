import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { toNairobiDate, dayRange } from '../appointments/slots.js';
import { Prisma, Priority, QueueStatus } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CheckInDto, WalkInDto } from './queue.dto.js';
import { QueueGateway } from './queue.gateway.js';

const TRANSITIONS: Record<QueueStatus, QueueStatus[]> = {
  WAITING: ['CALLED', 'SKIPPED'],
  CALLED: ['IN_SERVICE', 'WAITING', 'SKIPPED'],
  IN_SERVICE: ['DONE'],
  SKIPPED: ['WAITING'],
  DONE: [],
};

const ORDER: Prisma.QueueEntryOrderByWithRelationInput[] = [
  { priority: 'desc' },
  { checkedInAt: 'asc' },
  { ticketNumber: 'asc' },
];

const today = () => new Date(`${toNairobiDate(new Date())}T00:00:00Z`);

@Injectable()
export class QueueService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: QueueGateway,
  ) {}

  async list(userId: string) {
    const { facilityId } = await this.staffFor(userId);
    return this.prisma.queueEntry.findMany({
      where: { facilityId, queueDate: today() },
      include: { patient: { select: { fullName: true, phone: true } } },
      orderBy: ORDER,
    });
  }

  async checkIn(userId: string, { appointmentId, priority }: CheckInDto) {
    const { facilityId } = await this.staffFor(userId);
    const { start, end } = dayRange(toNairobiDate(new Date()));

    const entry = await this.prisma.$transaction(async (tx) => {
      const appointment = await tx.appointment.findFirst({
        where: { id: appointmentId, facilityId, startsAt: { gte: start, lt: end } },
      });
      if (!appointment) throw new NotFoundException('No such appointment today');

      const { count } = await tx.appointment.updateMany({
        where: { id: appointmentId, status: 'BOOKED' },
        data: { status: 'CHECKED_IN' },
      });
      if (!count) throw new ConflictException('Appointment cannot be checked in');

      return this.addEntry(tx, facilityId, appointment.patientId, priority, appointmentId);
    });
    this.gateway.queueChanged(facilityId);
    return entry;
  }

  async walkIn(userId: string, { fullName, phone, priority }: WalkInDto) {
    const { facilityId } = await this.staffFor(userId);
    const entry = await this.prisma.$transaction(async (tx) => {
      const patient =
        (await tx.patientProfile.findFirst({ where: { userId: null, phone, fullName } })) ??
        (await tx.patientProfile.create({ data: { fullName, phone } }));
      return this.addEntry(tx, facilityId, patient.id, priority);
    });
    this.gateway.queueChanged(facilityId);
    return entry;
  }

  async callNext(userId: string) {
    const { facilityId } = await this.staffFor(userId);
    const entry = await this.prisma.$transaction(async (tx) => {
      await this.lock(tx, facilityId); // two staff can't call the same patient
      const next = await tx.queueEntry.findFirst({
        where: { facilityId, queueDate: today(), status: 'WAITING' },
        orderBy: ORDER,
      });
      if (!next) throw new NotFoundException('Nobody is waiting');
      return tx.queueEntry.update({
        where: { id: next.id },
        data: { status: 'CALLED', calledAt: new Date() },
      });
    });
    this.gateway.queueChanged(facilityId);
    return entry;
  }

  async setStatus(userId: string, id: string, status: QueueStatus) {
    const { facilityId } = await this.staffFor(userId);
    const entry = await this.findEntry(id, facilityId);
    if (!TRANSITIONS[entry.status].includes(status)) {
      throw new ConflictException(`Cannot go from ${entry.status} to ${status}`);
    }

    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.queueEntry.updateMany({
        where: { id, status: entry.status },
        data: {
          status,
          ...(status === 'CALLED' && { calledAt: new Date() }),
          ...(status === 'DONE' && { completedAt: new Date() }),
        },
      });
      if (!count) throw new ConflictException('Someone else updated this entry');
      if (status === 'DONE' && entry.appointmentId) {
        await tx.appointment.update({
          where: { id: entry.appointmentId },
          data: { status: 'COMPLETED' },
        });
      }
    });
    this.gateway.queueChanged(facilityId);
    return { id, status };
  }

  async setPriority(userId: string, id: string, priority: Priority) {
    const { facilityId } = await this.staffFor(userId);
    await this.findEntry(id, facilityId);
    const entry = await this.prisma.queueEntry.update({ where: { id }, data: { priority } });
    this.gateway.queueChanged(facilityId);
    return entry;
  }

  async mine(userId: string) {
    const entries = await this.prisma.queueEntry.findMany({
      where: {
        patient: { userId },
        queueDate: today(),
        status: { in: ['WAITING', 'CALLED', 'IN_SERVICE'] },
      },
    });

    return Promise.all(
      entries.map(async ({ id, facilityId, ticketNumber, status }) => {
        const waiting = await this.prisma.queueEntry.findMany({
          where: { facilityId, queueDate: today(), status: 'WAITING' },
          orderBy: ORDER,
          select: { id: true },
        });
        const index = waiting.findIndex((w) => w.id === id);
        return { facilityId, ticketNumber, status, peopleAhead: index < 0 ? 0 : index };
      }),
    );
  }

  private async addEntry(
    tx: Prisma.TransactionClient,
    facilityId: string,
    patientId: string,
    priority?: Priority,
    appointmentId?: string,
  ) {
    await this.lock(tx, facilityId); // keeps ticket numbers unique
    const queueDate = today();
    const { _max } = await tx.queueEntry.aggregate({
      where: { facilityId, queueDate },
      _max: { ticketNumber: true },
    });
    return tx.queueEntry.create({
      data: {
        facilityId,
        patientId,
        appointmentId,
        priority,
        queueDate,
        ticketNumber: (_max.ticketNumber ?? 0) + 1,
      },
    });
  }

  private lock(tx: Prisma.TransactionClient, facilityId: string) {
    return tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${facilityId}))`;
  }

  private async findEntry(id: string, facilityId: string) {
    const entry = await this.prisma.queueEntry.findFirst({ where: { id, facilityId } });
    if (!entry) throw new NotFoundException('Queue entry not found');
    return entry;
  }

  private async staffFor(userId: string) {
    const staff = await this.prisma.staff.findUnique({ where: { userId } });
    if (!staff?.isActive) throw new ForbiddenException();
    return staff;
  }
}