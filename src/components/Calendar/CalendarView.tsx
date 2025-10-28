// File: CalendarView.tsx
// Author: Deepanshu Bhalia
// Purpose: Main Calendar component with month/week toggle + modal integration

import React, { useState, useCallback } from "react";
import { getMonthLabel } from "../../utils/date.utils";
import MonthView from "./MonthView";
import WeekView from "./WeekView";
import EventModal from "./EventModal";
import { useEventManager } from "../../hooks/useEventManager";

const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isMonthView, setIsMonthView] = useState(true); // toggle control

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const { addEvent, getEventCount } = useEventManager();

  // --- Navigation Handlers ---
  const handleNext = useCallback(() => {
    const next = new Date(currentDate);
    next.setDate(isMonthView ? currentDate.getDate() + 30 : currentDate.getDate() + 7);
    setCurrentDate(next);
  }, [currentDate, isMonthView]);

  const handlePrev = useCallback(() => {
    const prev = new Date(currentDate);
    prev.setDate(isMonthView ? currentDate.getDate() - 30 : currentDate.getDate() - 7);
    setCurrentDate(prev);
  }, [currentDate, isMonthView]);

  const handleToday = useCallback(() => setCurrentDate(new Date()), []);

  // --- Date Click (for modal) ---
  const handleDateClick = useCallback((date: Date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  }, []);

  // --- Save Event ---
  const handleSaveEvent = useCallback((data: { title: string; description: string; time: string }) => {
    if (selectedDate) {
      addEvent({
        date: selectedDate.toISOString().split("T")[0],
        title: data.title,
        description: data.description,
        time: data.time,
      });
    }
  }, [selectedDate, addEvent]);

  // --- Toggle View (Month <-> Week) ---
  const toggleView = useCallback(() => setIsMonthView((prev) => !prev), []);

  return (
    <div className="p-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
        <h2 className="text-2xl font-semibold text-neutral-900">
          {getMonthLabel(currentDate)}
        </h2>

        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="px-3 py-1 bg-neutral-200 rounded hover:bg-neutral-300"
          >
            Prev
          </button>
          <button
            onClick={handleToday}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Today
          </button>
          <button
            onClick={handleNext}
            className="px-3 py-1 bg-neutral-200 rounded hover:bg-neutral-300"
          >
            Next
          </button>
          <button
            onClick={toggleView}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
          >
            {isMonthView ? "Switch to Week View" : "Switch to Month View"}
          </button>
        </div>
      </div>

      {/* Conditionally Render View */}
      {isMonthView ? (
        <MonthView
          date={currentDate}
          onDateClick={handleDateClick}
          getEventCount={getEventCount}
        />
      ) : (
        <WeekView referenceDate={currentDate} />
      )}

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
      />
    </div>
  );
};

export default CalendarView;
