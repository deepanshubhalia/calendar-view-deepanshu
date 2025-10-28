// File: MonthView.tsx
// Purpose: Render 6x7 grid of CalendarCell components

import React from "react";
import { getCalendarGrid } from "../../utils/date.utils";
import CalendarCell from "./CalendarCell";

interface MonthViewProps {
  date: Date;
  onDateClick: (date: Date) => void;
  getEventCount: (date: Date) => number;
}

const MonthView: React.FC<MonthViewProps> = ({
  date,
  onDateClick,
  getEventCount,
}) => {
  const days = getCalendarGrid(date);

  return (
    <div className="grid grid-cols-7 gap-1 border-t border-l border-neutral-300">
      {days.map((day, index) => (
        <CalendarCell
          key={index}
          date={day}
          currentMonth={date}
          onClick={() => onDateClick(day)}
          eventsCount={getEventCount(day)}
        />
      ))}
    </div>
  );
};

export default MonthView;
