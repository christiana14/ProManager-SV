"use client";

import { Task, Event } from "@/types";

interface CalendarDayProps {
  date: Date;
  day: number;
  tasks: Array<{ type: "task"; task: Task; projectName: string }>;
  events: Array<{ type: "event"; event: Event }>;
  onClick: () => void;
}

export function CalendarDay({ day, tasks, events, onClick }: CalendarDayProps) {
  const getTaskClass = (status: Task["status"]) => {
    const classes = {
      pending: "bg-gray text-white",
      progress: "bg-warning text-white",
      complete: "bg-success text-white",
      delayed: "bg-danger text-white",
    };
    return classes[status];
  };

  const getEventClass = (type: Event["type"]) => {
    return type === "meeting" ? "bg-purple text-white" : "bg-cyan text-white";
  };

  return (
    <div
      className="bg-white min-h-[110px] p-2 cursor-pointer hover:bg-gray-50 transition-colors relative"
      onClick={onClick}
    >
      <span className="block font-semibold text-sm text-gray-700 mb-1">{day}</span>
      <div className="space-y-0.5">
        {tasks.map((item, index) => (
          <div
            key={`task-${index}`}
            className={`text-[10px] px-1.5 py-0.5 rounded text-white font-medium truncate ${getTaskClass(
              item.task.status
            )}`}
            title={`Proyecto: ${item.projectName}`}
          >
            {item.task.name}
          </div>
        ))}
        {events.map((item, index) => (
          <div
            key={`event-${index}`}
            className={`text-[10px] px-1.5 py-0.5 rounded text-white font-medium truncate ${getEventClass(
              item.event.type
            )}`}
            title={item.event.type}
          >
            {item.event.type === "meeting" ? "👥" : "📌"} {item.event.title}
          </div>
        ))}
      </div>
    </div>
  );
}

