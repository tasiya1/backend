import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, Event } from '@prisma/client';

@Injectable()
export class EventsService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<Event[]> {
    return await this.prisma.event.findMany();
  }

  async findOne(id: number): Promise<Event | null> {
    return await this.prisma.event.findUnique({
      where: { id },
    });
  }

async create(data: Prisma.EventCreateInput): Promise<Event> {
  console.log('🔹 create called with:', data);
  const event = await this.prisma.event.create({ data });
  console.log('🔹 event created:', event);
  return event;
}

  async update(id: number, data: Prisma.EventUpdateInput): Promise<Event> {
    return await this.prisma.event.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Event> {
    return await this.prisma.event.delete({
      where: { id },
    });
  }

  async findSimilar(id: number): Promise<Event[]> {
  const current = await this.prisma.event.findUnique({ where: { id } });
  if (!current) return [];

  return await this.prisma.event.findMany({
    where: {
      category: current.category,
      NOT: { id: id },
    },
    take: 3,
  });
}
}