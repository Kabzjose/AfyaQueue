import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AppointmentsModule } from './appointments/appointments.module.js';
import { SchedulesModule } from './schedules/schedules.module.js';
import { QueueModule } from './queue/queue.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({

  imports: [ConfigModule.forRoot({ isGlobal: true }), 
    PrismaModule, AuthModule,AppointmentsModule,SchedulesModule,QueueModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
