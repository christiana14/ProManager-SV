"use client";

import { useState } from "react";
import { useProjectStore } from "@/lib/stores/projectStore";
import { useAuthStore } from "@/lib/stores/authStore";
import { CalendarGrid } from "@/components/calendar/CalendarGrid";
import { CalendarTaskModal } from "@/components/calendar/CalendarTaskModal";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthName, addMonth, subtractMonth } from "@/lib/utils/dateUtils";
import { Task, Event } from "@/types";

export default function CalendarPage() {
  const { projects, events, createEvent, updateProject } = useProjectStore();
  const { user } = useAuthStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const handlePrevMonth = () => {
    setCurrentDate(subtractMonth(currentDate));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonth(currentDate));
  };

  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
    setIsModalOpen(true);
  };

  const handleSubmitTask = async (formData: any) => {
    if (!user) return;

    if (formData.projectId) {
      // Es una tarea de proyecto
      const project = projects.find((p) => p.id === formData.projectId);
      if (!project) return;

      const newTask: Task = {
        name: formData.name,
        resp: formData.resp || "Sin Asignar",
        start: formData.start,
        end: formData.end,
        status: formData.status || "pending",
      };

      await updateProject(formData.projectId, {
        tasks: [...project.tasks, newTask],
      });
    } else {
      // Es un evento suelto
      const newEvent: Omit<Event, "id"> = {
        ownerId: user.uid,
        title: formData.name,
        type: formData.type,
        start: formData.start,
        end: formData.end,
      };

      await createEvent(newEvent);
    }
  };

  return (
    <div className="p-10 animate-fadeIn">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Calendario de Actividades</h1>
          <p className="text-sm text-text-light">
            Gestiona tareas de proyectos y eventos personales.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Button variant="outline" icon={ChevronLeft} onClick={handlePrevMonth}>
            Anterior
          </Button>
          <h2 className="text-xl font-semibold min-w-[150px] text-center">
            {getMonthName(currentMonth, currentYear)}
          </h2>
          <Button variant="outline" icon={ChevronRight} onClick={handleNextMonth}>
            Siguiente
          </Button>
        </div>
      </header>

      <CalendarGrid
        year={currentYear}
        month={currentMonth}
        projects={projects.map((p) => ({ id: p.id, name: p.name, tasks: p.tasks }))}
        events={events}
        onDayClick={handleDayClick}
      />

      <div className="mt-5 text-sm text-gray-600 flex gap-4 flex-wrap items-center">
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded bg-purple"></div>
          Reunión
        </span>
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded bg-cyan"></div>
          Personal
        </span>
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded bg-accent"></div>
          Proyecto
        </span>
        <span className="text-gray-300">|</span>
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded bg-danger"></div>
          Atrasado
        </span>
        <span className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded bg-success"></div>
          Completo
        </span>
      </div>

      <CalendarTaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDate(null);
        }}
        selectedDate={selectedDate}
        onSubmit={handleSubmitTask}
      />
    </div>
  );
}

