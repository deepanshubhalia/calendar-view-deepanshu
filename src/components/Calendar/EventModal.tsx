// File: EventModal.tsx
// Author: Deepanshu Bhalia
// Purpose: Simple modal for adding or editing calendar events
// Note: Keeping the logic minimal and easy to follow

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EventData {
  title: string;
  description: string;
  time: string;
}

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: EventData) => void;
  defaultData?: EventData;
}

const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  defaultData,
}) => {
  // Local form state — I'm using useState to track input values
  const [formData, setFormData] = useState<EventData>({
    title: "",
    description: "",
    time: "",
  });

  // If editing, load the default data when modal opens
  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
    }
  }, [defaultData]);

  // Close modal when user presses Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Submit handler (I'm keeping validation very basic)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title.trim() === "") return;
    onSave(formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-labelledby="event-modal-title"
          aria-describedby="event-modal-desc"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50"
        >
          {/* Modal box */}
          <motion.div
            initial={{ y: -30 }}
            animate={{ y: 0 }}
            exit={{ y: -30 }}
            transition={{ duration: 0.25 }}
            className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6"
          >
        <h2
          id="event-modal-title"
          className="text-xl font-semibold mb-4 text-neutral-900"
        >
          {defaultData ? "Edit Event" : "Add Event"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-neutral-700">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full border border-neutral-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-400 outline-none"
              placeholder="Meeting with team"
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-700">Time</label>
            <input
              type="time"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
              className="w-full border border-neutral-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-neutral-700">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full border border-neutral-300 rounded px-2 py-1 h-20 focus:ring-2 focus:ring-blue-400 outline-none resize-none"
              placeholder="Notes about the event"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1 rounded bg-neutral-200 hover:bg-neutral-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
            >
              Save
            </button>
          </div>
        </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;
