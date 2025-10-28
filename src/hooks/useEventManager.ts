// File: useEventManager.ts
// Author: Deepanshu Bhalia
// Purpose: Simple event management hook to handle adding, reading and counting events
// Note: Not using any complex state manager yet, just React + local array

import { useState } from "react";

export interface CalendarEvent {
  id: string;
  date: string; // stored as ISO date string for simplicity
  title: string;
  time: string;
  description: string;
}

export function useEventManager() {
  // This holds all events in memory (no backend)
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  // Add new event
  const addEvent = (event: Omit<CalendarEvent, "id">) => {
    const newEvent = { ...event, id: Date.now().toString() };
    setEvents((prev) => [...prev, newEvent]);
  };

  // Get events for a specific date
  const getEventsByDate = (date: Date) => {
    const target = date.toISOString().split("T")[0];
    return events.filter((e) => e.date === target);
  };

  // Count events for that date (for showing small badges)
  const getEventCount = (date: Date) => getEventsByDate(date).length;

  return { events, addEvent, getEventsByDate, getEventCount };
}
