"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/lib/stores/authStore";
import { useProjectStore } from "@/lib/stores/projectStore";
import { formatDate } from "@/lib/utils/dateUtils";

interface CalendarTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | null;
  onSubmit: (data: any) => void;
}

export function CalendarTaskModal({
  isOpen,
  onClose,
  selectedDate,
  onSubmit,
}: CalendarTaskModalProps) {
  const { userData } = useAuthStore();
  const { projects } = useProjectStore();
  const [isProjectTask, setIsProjectTask] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    start: "",
    end: "",
    projectId: "",
    resp: "",
    status: "pending" as const,
    type: "meeting" as "meeting" | "reminder",
  });

  useEffect(() => {
    if (selectedDate) {
      const dateStr = formatDate(selectedDate, "yyyy-MM-dd");
      setFormData((prev) => ({
        ...prev,
        start: dateStr,
        end: dateStr,
      }));
    }
  }, [selectedDate]);

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert("Nombre requerido");
      return;
    }

    if (isProjectTask && !formData.projectId) {
      alert("Debes seleccionar un proyecto válido (o crea uno primero).");
      return;
    }

    onSubmit(formData);
    setFormData({
      name: "",
      start: "",
      end: "",
      projectId: "",
      resp: "",
      status: "pending",
      type: "meeting",
    });
    setIsProjectTask(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nueva Actividad"
      footer={
        <>
          <Button variant="text" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Guardar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-text-main mb-1">
            Título
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Reunión cliente, Comprar insumos..."
            className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
          />
        </div>

        <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200">
          <label className="flex items-center gap-2.5 cursor-pointer m-0">
            <input
              type="checkbox"
              checked={isProjectTask}
              onChange={(e) => setIsProjectTask(e.target.checked)}
              className="w-auto"
            />
            Vincular a un Proyecto existente
          </label>
        </div>

        {isProjectTask ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-text-main mb-1">
                Seleccionar Proyecto:
              </label>
              <select
                value={formData.projectId}
                onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}
                className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
              >
                <option value="">Seleccionar...</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-text-main mb-1">
                  Responsable
                </label>
                <select
                  value={formData.resp}
                  onChange={(e) => setFormData({ ...formData, resp: e.target.value })}
                  className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
                >
                  <option value="">Sin Asignar</option>
                  {userData?.collaborators.map((collab, index) => (
                    <option key={index} value={collab}>
                      {collab}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-text-main mb-1">
                  Estado
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      status: e.target.value as "pending" | "progress" | "complete",
                    })
                  }
                  className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
                >
                  <option value="pending">Pendiente</option>
                  <option value="progress">En Curso</option>
                  <option value="complete">Completo</option>
                </select>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-semibold text-text-main mb-1">
              Tipo de Evento
            </label>
            <select
              value={formData.type}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  type: e.target.value as "meeting" | "reminder",
                })
              }
              className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
            >
              <option value="meeting">Reunión</option>
              <option value="reminder">Recordatorio / Tarea Personal</option>
            </select>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-text-main mb-1">
              Fecha Inicio
            </label>
            <input
              type="date"
              value={formData.start}
              onChange={(e) => setFormData({ ...formData, start: e.target.value })}
              className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-text-main mb-1">
              Fecha Fin
            </label>
            <input
              type="date"
              value={formData.end}
              onChange={(e) => setFormData({ ...formData, end: e.target.value })}
              className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}

