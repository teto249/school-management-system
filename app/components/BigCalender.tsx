"use client";
import { Calendar, momentLocalizer, View, Views } from "react-big-calendar";
import moment from "moment";
import { calendarEvents } from "../lib/data";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useState } from "react";

const localizer = momentLocalizer(moment);

export default function BigCalendar() {
  const [view, setView] = useState<View>(Views.WORK_WEEK);
  const [date, setDate] = useState(new Date(2025, 10, 13)); // November 13, 2025

  const handleNavigate = (newDate: Date) => {
    setDate(newDate);
  };

  return (
    <div className="h-[95%] bg-white rounded-xl p-4">
      <style jsx global>{`
        .rbc-toolbar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding: 10px 0;
          gap: 10px;
        }

        .rbc-toolbar button {
          color: #6b7280;
          background-color: white;
          border: 1px solid #e5e7eb;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .rbc-toolbar button:hover {
          background-color: #f3f4f6;
          border-color: #d1d5db;
          color: #374151;
        }

        .rbc-toolbar button:active,
        .rbc-toolbar button.rbc-active {
          background-color: #3b82f6;
          color: white;
          border-color: #3b82f6;
        }

        .rbc-toolbar button:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .rbc-toolbar-label {
          font-size: 16px;
          font-weight: 600;
          color: #111827;
          text-align: center;
          flex-grow: 1;
        }

        .rbc-btn-group {
          display: flex;
          gap: 4px;
        }

        .rbc-btn-group button:first-child {
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
        }

        .rbc-btn-group button:last-child {
          border-top-left-radius: 0;
          border-bottom-left-radius: 0;
        }

        .rbc-btn-group button:not(:first-child):not(:last-child) {
          border-radius: 0;
          border-left: none;
          border-right: none;
        }
      `}</style>
      <Calendar
        localizer={localizer}
        events={calendarEvents}
        startAccessor="start"
        endAccessor="end"
        views={["work_week", "day"]}
        view={view}
        date={date}
        onNavigate={handleNavigate}
        onView={setView}
        style={{ height: "100%" }}
        min={new Date(2025, 1, 0, 8, 0, 0)}
        max={new Date(2025, 1, 0, 17, 0, 0)}
        eventPropGetter={(event) => {
          let backgroundColor = "#C3EBFA"; // light blue (default)
          let textColor = "#1e3a8a";

          if (event.title.includes("Math")) {
            backgroundColor = "#C3EBFA"; // light blue
            textColor = "#1e3a8a";
          } else if (event.title.includes("English")) {
            backgroundColor = "#FFFBEB"; // light yellow/cream
            textColor = "#92400e";
          } else if (event.title.includes("Biology")) {
            backgroundColor = "#FEF3C7"; // yellow
            textColor = "#92400e";
          } else if (event.title.includes("Physics")) {
            backgroundColor = "#E0E7FF"; // light purple
            textColor = "#3730a3";
          } else if (event.title.includes("Chemistry")) {
            backgroundColor = "#FCE7F3"; // light pink
            textColor = "#831843";
          } else if (event.title.includes("History")) {
            backgroundColor = "#FEF3C7"; // yellow
            textColor = "#92400e";
          }

          return {
            style: {
              backgroundColor,
              color: textColor,

              borderRadius: "6px",
              border: "none",
              padding: "2px 6px",
              fontSize: "11px",
              fontWeight: "500",
            },
          };
        }}
      />
    </div>
  );
}
