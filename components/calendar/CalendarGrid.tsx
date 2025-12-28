"use client";

import { Task, Event } from "@/types";
import { isDateInRange } from "@/lib/utils/dateUtils";
import { CalendarDay } from "./CalendarDay";

interface CalendarGridProps {
  year: number;
  month: number;
  projects: Array<{ id: string; name: string; tasks: Task[] }>;
  events: Event[];
  onDayClick: (date: Date) => void;
}

export function CalendarGrid({
  year,
  month,
  projects,
  events,
  onDayClick,
}: CalendarGridProps) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const firstDayOfWeek = firstDay.getDay();
  const daysInMonth = lastDay.getDate();

  const emptyDays = Array(firstDayOfWeek).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getTasksForDate = (day: number): Array<{ type: "task"; task: Task; projectName: string }> => {
    const date = new Date(year, month, day);
    const tasks: Array<{ type: "task"; task: Task; projectName: string }> = [];

    projects.forEach((project) => {
      project.tasks.forEach((task) => {
        if (task.start && task.end && isDateInRange(date, task.start, task.end)) {
          tasks.push({ type: "task", task, projectName: project.name });
        }
      });
    });

    return tasks;
  };

  const getEventsForDate = (day: number): Array<{ type: "event"; event: Event }> => {
    const date = new Date(year, month, day);
    const dayEvents: Array<{ type: "event"; event: Event }> = [];

    events.forEach((event) => {
      if (event.start && event.end && isDateInRange(date, event.start, event.end)) {
        dayEvents.push({ type: "event", event });
      }
    });

    return dayEvents;
  };

  return (
    <div className="bg-white rounded-lg border border-border p-5 shadow-sm">
      <div className="grid grid-cols-7 mb-2.5">
        {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-text-light text-xs uppercase"
          >
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200">
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} className="bg-gray-50 min-h-[110px]" />
        ))}
        {days.map((day) => {
          const date = new Date(year, month, day);
          const tasks = getTasksForDate(day);
          const dayEvents = getEventsForDate(day);
          return (
            <CalendarDay
              key={day}
              date={date}
              day={day}
              tasks={tasks}
              events={dayEvents}
              onClick={() => onDayClick(date)}
            />
          );
        })}
      </div>
    </div>
  );
}

