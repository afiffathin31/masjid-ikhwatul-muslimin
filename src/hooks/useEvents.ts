import { useState, useEffect } from 'react';
import type { Event } from '@/types';

const STORAGE_KEY = 'masjid_events';

const defaultEvents: Event[] = [
  {
    id: '1',
    title: 'Kajian Rutin Ahad Pagi',
    description: 'Kajian kitab Riyadhus Shalihin bersama Ustadz Ahmad',
    startDate: '2025-02-23T08:00:00',
    endDate: '2025-02-23T10:00:00',
    location: 'Ruang Utama Masjid',
    coverImage: '/images/event-1.jpg',
    registrationLink: '',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Pengajian Bulanan Ibu-Ibu',
    description: 'Pengajian bulanan untuk majelis taklim ibu-ibu',
    startDate: '2025-02-25T09:00:00',
    endDate: '2025-02-25T11:00:00',
    location: 'Aula Masjid',
    coverImage: '/images/event-2.jpg',
    registrationLink: 'https://wa.me/6281234567890',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Buka Bersama Ramadhan',
    description: 'Acara buka bersama selama bulan Ramadhan',
    startDate: '2025-03-15T17:30:00',
    endDate: '2025-03-15T19:00:00',
    location: 'Halaman Masjid',
    coverImage: '/images/event-3.jpg',
    registrationLink: '',
    createdAt: new Date().toISOString(),
  },
];

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setEvents(JSON.parse(stored));
    } else {
      setEvents(defaultEvents);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultEvents));
    }
    setIsLoaded(true);
  }, []);

  const saveEvents = (newEvents: Event[]) => {
    setEvents(newEvents);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
  };

  const addEvent = (event: Omit<Event, 'id' | 'createdAt'>) => {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...events, newEvent];
    saveEvents(updated);
    return newEvent;
  };

  const updateEvent = (id: string, updates: Partial<Event>) => {
    const updated = events.map((e) => (e.id === id ? { ...e, ...updates } : e));
    saveEvents(updated);
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter((e) => e.id !== id);
    saveEvents(updated);
  };

  const getUpcomingEvents = () => {
    const now = new Date();
    return events
      .filter((e) => new Date(e.endDate) >= now)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  };

  return {
    events,
    isLoaded,
    addEvent,
    updateEvent,
    deleteEvent,
    getUpcomingEvents,
  };
}
