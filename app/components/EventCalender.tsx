"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Parent-Teacher Meeting",
    time: "3:00 PM - 5:00 PM",
    description: "Discuss student progress and upcoming semester plans",
  },
  {
    id: 2,
    title: "Math Olympiad",
    time: "10:00 AM - 12:00 PM",
    description: "Grade 10 mathematics competition in Room 205",
  },
  {
    id: 3,
    title: "Sports Day",
    time: "All Day",
    description: "Annual athletics competition and team building activities",
  },
];



function EventsCard({
  name,
  day,
  description,
}: {
  name: string;
  day: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-1 p-3 rounded-lg bg-green-50 border-t-4 border-green-700">
      <div className="flex justify-between items-center">
        <h4 className="text-sm font-semibold text-gray-800">{name}</h4>
        <p className="text-xs text-gray-500">{day}</p>
      </div>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const previousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const today = new Date();

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="h-10"></div>);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear();

    days.push(
      <div
        key={day}
        className={`h-10 flex items-center justify-center rounded-full cursor-pointer text-sm
          ${isToday ? "bg-blue-500 text-white font-bold" : "hover:bg-gray-100"}
        `}
      >
        {day}
      </div>
    );
  }

  return (
    <div className="bg-white h-full flex flex-col justify-around p-4 rounded-2xl">
      {/* Calendar Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextMonth}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days */}
      <div className="grid grid-cols-7 gap-2">{days}</div>

      {/* Events Section */}
      <div className="mt-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className=" font-bold underline">Events</h3>
          <button className="text-gray-600 hover:text-gray-800 text-xl font-bold leading-none">
            ⋮
          </button>
        </div>
        {/* Events */}
        <div className="space-y-3 py-3">
          {events.map((event) => (
            <EventsCard
              key={event.id}
              day={event.time}
              description={event.description}
              name={event.title}
            />
          ))}
        </div>

        {/* Announcements */}
       
      </div>
    </div>
  );
}
