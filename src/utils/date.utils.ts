// File: date.utils.ts
// Author: Deepanshu Bhalia
// Purpose: Helper functions for date calculations used in Calendar component
// Note: Keeping functions simple and easy to understand

// I'm importing only what we need from date-fns (lightweight and allowed)
import { startOfMonth, addDays, subDays, isSameDay as isSameDayFn } from "date-fns";

// Function 1️⃣ - Check if two dates fall on the same day
// Useful for highlighting "today" and selected dates
export function isSameDay(date1: Date, date2: Date): boolean {
  return isSameDayFn(date1, date2);
}

// Function 2️⃣ - Get all 42 cells (6 weeks * 7 days) for a given month
// This ensures our calendar always shows complete weeks, even partial ones
export function getCalendarGrid(date: Date): Date[] {
  const totalCells = 42; // I'm using 42 cells because we need 6 weeks * 7 days

  // Start from the first day of the month
  const monthStart = startOfMonth(date);

  // Find the first visible day (may include few days from previous month)
  const startDay = monthStart.getDay(); // 0 = Sunday, 6 = Saturday
  const gridStart = subDays(monthStart, startDay);

  const daysArray: Date[] = [];

  for (let i = 0; i < totalCells; i++) {
    // each cell represents a date
    const newDate = addDays(gridStart, i);
    daysArray.push(newDate);
  }

  return daysArray;
}

// Function 3️⃣ - Format month label (e.g., "October 2025")
export function getMonthLabel(date: Date): string {
  const month = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();
  return `${month} ${year}`;
}

// Function 4️⃣ - Check if a given date belongs to the same month as reference date
// (for graying out extra cells)
export function isSameMonth(reference: Date, target: Date): boolean {
  return (
    reference.getFullYear() === target.getFullYear() &&
    reference.getMonth() === target.getMonth()
  );
}
