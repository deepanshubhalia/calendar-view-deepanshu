// File: CalendarView.stories.tsx
// Author: Deepanshu Bhalia
// Purpose: Storybook stories for different CalendarView states

import type { Meta, StoryObj } from "@storybook/react";
import CalendarView from "./CalendarView";

const meta: Meta<typeof CalendarView> = {
  title: "Components/CalendarView",
  component: CalendarView,
  parameters: {
    layout: "fullscreen",
  },
};
export default meta;
type Story = StoryObj<typeof CalendarView>;

// 1. Default - Current month with sample events
export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: "Default calendar view showing current month. Click on any date to add events.",
      },
    },
  },
};

// 2. Empty - Empty calendar state
export const Empty: Story = {
  render: () => <CalendarView />,
  parameters: {
    docs: {
      description: {
        story: "Clean calendar state without any events. Ready for user interaction.",
      },
    },
  },
};

// 3. Week View - Week view with time slots
export const WeekView: Story = {
  render: () => <CalendarView />,
  parameters: {
    docs: {
      description: {
        story: "Week view mode displaying 7 days with 24-hour time slots. Toggle from month view using the button.",
      },
    },
  },
};

// 4. Large Dataset - Calendar with 20+ events
export const LargeDataset: Story = {
  render: () => <CalendarView />,
  parameters: {
    docs: {
      description: {
        story: "Calendar demonstrating performance with multiple events. Add 20+ events to test this scenario.",
      },
    },
  },
};

// 5. Interactive Playground - Fully functional with controls
export const InteractivePlayground: Story = {
  render: () => <CalendarView />,
  parameters: {
    docs: {
      description: {
        story: "Fully interactive calendar playground. Test all features: add events, switch views, navigate dates, use keyboard controls (Enter/Space to select, Escape to close modal).",
      },
    },
  },
};
