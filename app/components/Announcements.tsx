"use client";
import { Bell } from "lucide-react";

const announcements = [
  {
    id: 1,
    title: "Holiday Notice",
    time: "Nov 15, 2025",
    description: "School will be closed for Thanksgiving break",
  },
  {
    id: 2,
    title: "New Library Hours",
    time: "Nov 18, 2025",
    description: "Library now open until 8 PM on weekdays",
  },
  {
    id: 3,
    title: "Science Fair Registration",
    time: "Nov 20, 2025",
    description: "Register for the annual science fair by this date",
  },
];

export default function Announcements() {
  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl shadow-sm">
      <div className="flex items-center gap-2 mb-3 sm:mb-4">
        <Bell size={18} className="text-amber-600 sm:w-5 sm:h-5" />
        <h3 className="text-base sm:text-lg font-semibold text-gray-800">Announcements</h3>
      </div>
      <div className="space-y-2 sm:space-y-3">
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className="flex flex-col gap-1.5 sm:gap-2 p-2.5 sm:p-3 rounded-lg bg-yellow-50 border-l-4 border-yellow-500 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start gap-2">
              <h4 className="text-xs sm:text-sm font-semibold text-gray-800 flex-1 min-w-0">
                {announcement.title}
              </h4>
              <p className="text-xs text-gray-500 whitespace-nowrap">
                {announcement.time}
              </p>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              {announcement.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
