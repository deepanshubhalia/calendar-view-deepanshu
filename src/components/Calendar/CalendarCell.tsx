// File: CalendarCell.tsx
// Author: Deepanshu Bhalia
// Purpose: Individual date cell with keyboard accessibility

import React from "react";
import clsx from "clsx";

interface CalendarCellProps {
  date: Date;
  currentMonth: Date;
  onClick: () => void;
  eventsCount?: number;
}

const CalendarCell: React.FC<CalendarCellProps> = ({
  date,
  currentMonth,
  onClick,
  eventsCount = 0,
}) => {
  const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
  const isToday = new Date().toDateString() === date.toDateString();

  // Keyboard click handler (Enter / Space)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Day ${date.getDate()}`}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={clsx(
        "relative border-b border-r h-20 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500 transition-all",
        isCurrentMonth ? "bg-white" : "bg-neutral-100",
        isToday && "bg-blue-50 border-blue-400"
      )}
    >
      {/* Date number */}
      <div className="absolute top-1 left-1 text-sm font-medium text-neutral-700">
        {date.getDate()}
      </div>

      {/* Event badge */}
      {eventsCount > 0 && (
        <div className="absolute bottom-1 right-1 bg-blue-500 text-white text-xs rounded-full px-2 py-[1px]">
          {eventsCount}
        </div>
      )}
    </div>
  );
};

export default React.memo(CalendarCell);
