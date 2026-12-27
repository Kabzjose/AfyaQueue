import { Module } from '@nestjs/common';
import { QueueController } from './queue.controller.js';
import { QueueGateway } from './queue.gateway.js';
import { QueueService } from './queue.service.js';

@Module({
  controllers: [QueueController],
  providers: [QueueService, QueueGateway],
})
export class QueueModule {}