import { Injectable } from '@nestjs/common';

export interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
}

@Injectable()
export class EventsService {
private events: Event[] = [
  {
    id: 1,
    title: 'Rock Concert',
    description: 'A fun evening with live music and friends.',
    date: '2026-04-01T19:00:00Z',
    location: 'Lviv Opera House',
    category: 'Music',
  },
  {
    id: 2,
    title: 'Art Workshop',
    description: 'Learn to paint with local artists.',
    date: '2026-04-05T14:00:00Z',
    location: 'Lviv Art Center',
    category: 'Art',
  },
  {
    id: 3,
    title: 'Tech Meetup',
    description: 'Discuss the latest in web development.',
    date: '2026-04-10T18:30:00Z',
    location: 'Lviv IT Hub',
    category: 'Tech',
  },
];
private nextId = 4; // щоб create працював

  findAll() {
    return this.events;
  }

  findOne(id: number) {
    return this.events.find(e => e.id === id);
  }

  create(event: Omit<Event, 'id'>) {
    const newEvent = { ...event, id: this.nextId++ };
    this.events.push(newEvent);
    return newEvent;
  }

  update(id: number, event: Partial<Omit<Event, 'id'>>) {
    const index = this.events.findIndex(e => e.id === id);
    if (index === -1) return null;
    this.events[index] = { ...this.events[index], ...event };
    return this.events[index];
  }

  delete(id: number) {
    const index = this.events.findIndex(e => e.id === id);
    if (index === -1) return null;
    const deleted = this.events.splice(index, 1);
    return deleted[0];
  }
}