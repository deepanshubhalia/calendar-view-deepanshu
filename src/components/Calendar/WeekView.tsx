// File: WeekView.tsx
// Author: Deepanshu Bhalia
// Purpose: Display one week view with hourly time slots
// Note: I'm keeping layout simple and understandable, no fancy CSS tricks.

import React from "react";
import { addDays, startOfWeek, format } from "date-fns";

interface WeekViewProps {
  referenceDate: Date; // which week to display
}

const WeekView: React.FC<WeekViewProps> = ({ referenceDate }) => {
  // Get start of week (assuming week starts on Sunday)
  const startDate = startOfWeek(referenceDate, { weekStartsOn: 0 });

  // Generate all 7 days of this week
  const weekDays = Array.from({ length: 7 }).map((_, i) =>
    addDays(startDate, i)
  );

  // Generate 24-hour slots
  const hours = Array.from({ length: 24 }).map((_, i) => i);

  return (
    <div className="overflow-x-auto">
      {/* Header with day names */}
      <div className="grid grid-cols-8 border-b border-neutral-300 bg-neutral-100 text-sm font-medium">
        <div className="p-2 text-center text-neutral-500">Time</div>
        {weekDays.map((day, i) => (
          <div key={i} className="p-2 text-center text-neutral-700">
            {format(day, "EEE dd")} {/* e.g., Mon 21 */}
          </div>
        ))}
      </div>

      {/* Grid of hourly slots */}
      <div className="grid grid-cols-8 text-sm">
        {/* Left column - times */}
        <div className="flex flex-col border-r border-neutral-300">
          {hours.map((hour) => (
            <div
              key={hour}
              className="h-12 border-b border-neutral-200 text-right pr-2 text-neutral-500"
            >
              {`${hour.toString().padStart(2, "0")}:00`}
            </div>
          ))}
        </div>

        {/* Right columns - each day */}
        {weekDays.map((day, i) => (
          <div
            key={i}
            className="flex flex-col border-r border-neutral-300 hover:bg-neutral-50 transition-colors"
          >
            {hours.map((hour) => (
              <div
                key={hour}
                className="h-12 border-b border-neutral-200 hover:bg-blue-50 cursor-pointer"
                title={`Click to add event at ${format(day, "EEE")} ${hour}:00`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeekView;
