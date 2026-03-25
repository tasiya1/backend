import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { EventsService } from './events.service';
import { Event, Prisma } from '@prisma/client';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  getAll() {
    return this.eventsService.findAll();
  }

@Get(':id')
async findOne(@Param('id') id: string) {
  return await this.eventsService.findOne(Number(id));
}

@Get(':id/recommendations')
async recommendations(@Param('id') id: string) {
  return await this.eventsService.findSimilar(Number(id));
}

@Post()
async create(@Body() data: Prisma.EventCreateInput) {
  console.log('💬 body from frontend:', data);
  return await this.eventsService.create(data);
}

  @Put(':id')
  update(@Param('id') id: string, @Body() event: Partial<Omit<Event, 'id'>>) {
    return this.eventsService.update(+id, event);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.eventsService.delete(+id);
  }
}