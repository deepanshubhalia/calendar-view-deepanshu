// File: CalendarView.stories.tsx
// Author: Deepanshu Bhalia
// Purpose: Storybook stories for different CalendarView states

import type { Meta, StoryObj } from "@storybook/react";
import CalendarView from "./CalendarView";

const meta: Meta<typeof CalendarView> = {
  title: "Components/CalendarView",
  component: CalendarView,
};
export default meta;
type Story = StoryObj<typeof CalendarView>;

// Default Month View
export const Default: Story = {
  args: {},
};

// Week View
export const WeekViewMode: Story = {
  render: () => <CalendarView />,
  parameters: {
    docs: { description: { story: "Displays week view mode" } },
  },
};

// Empty State
export const Empty: Story = {
  render: () => <CalendarView />,
  parameters: {
    docs: { description: { story: "No events added yet" } },
  },
};
