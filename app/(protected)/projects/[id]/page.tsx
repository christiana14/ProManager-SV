"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useProjectStore } from "@/lib/stores/projectStore";
import { useAuthStore } from "@/lib/stores/authStore";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Trash2, FileText, Plus, X } from "lucide-react";
import { Task } from "@/types";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function ProjectDetailPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;
  const { projects, updateProject, deleteProject } = useProjectStore();
  const { userData } = useAuthStore();
  const [project, setProject] = useState(
    projects.find((p) => p.id === projectId)
  );

  useEffect(() => {
    const currentProject = projects.find((p) => p.id === projectId);
    setProject(currentProject);
  }, [projects, projectId]);

  if (!project) {
    return (
      <div className="p-10">
        <div className="text-center py-16">
          <p className="text-text-light">Proyecto no encontrado</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => router.push("/dashboard")}
          >
            Volver al Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const handleDeleteProject = async () => {
    if (!confirm("¿Eliminar proyecto?")) return;
    await deleteProject(projectId);
    router.push("/dashboard");
  };

  const handleExportPDF = async () => {
    const { exportToPDF } = await import("@/lib/utils/pdfUtils");
    exportToPDF("pdf-content", `Plan_${project.name}_${Date.now()}.pdf`);
  };

  const handleUpdateTask = (
    index: number,
    field: keyof Task,
    value: string
  ) => {
    const updatedTasks = [...project.tasks];
    updatedTasks[index] = { ...updatedTasks[index], [field]: value };
    updateProject(projectId, { tasks: updatedTasks });
  };

  const handleUpdateStatus = (index: number, status: Task["status"]) => {
    const updatedTasks = [...project.tasks];
    updatedTasks[index] = { ...updatedTasks[index], status };
    updateProject(projectId, { tasks: updatedTasks });
  };

  const handleAddTask = () => {
    const newTask: Task = {
      name: "",
      resp: "",
      start: "",
      end: "",
      status: "pending",
    };
    updateProject(projectId, { tasks: [...project.tasks, newTask] });
  };

  const handleDeleteTask = (index: number) => {
    if (!confirm("¿Borrar?")) return;
    const updatedTasks = project.tasks.filter((_, i) => i !== index);
    updateProject(projectId, { tasks: updatedTasks });
  };

  const calculateDays = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const getStatusClass = (status: Task["status"]) => {
    const classes = {
      pending: "bg-gray text-white",
      progress: "bg-warning text-white",
      complete: "bg-success text-white",
      delayed: "bg-danger text-white",
    };
    return classes[status];
  };

  return (
    <div className="p-10 animate-fadeIn">
      <header className="flex justify-between items-center mb-8">
        <Button variant="text" icon={ArrowLeft} onClick={() => router.push("/dashboard")}>
          Volver
        </Button>
        <div className="flex gap-2">
          <Button variant="danger-outline" icon={Trash2} onClick={handleDeleteProject}>
            Eliminar
          </Button>
          <Button variant="primary" icon={FileText} onClick={handleExportPDF}>
            Exportar PDF
          </Button>
        </div>
      </header>

      {/* PDF Content */}
      <div
        id="pdf-content"
        className="bg-white rounded-none shadow-md p-12 mb-8 border border-gray-200 max-w-6xl mx-auto"
      >
        <div className="flex justify-between items-start mb-8 pb-4 border-b-2 border-black">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
            <p className="text-base text-gray-600">{project.description}</p>
          </div>
          <div className="text-right space-y-1">
            <div>
              <label className="block text-[10px] text-gray-600 font-bold uppercase">
                ADMINISTRADOR
              </label>
              <span className="text-sm font-medium">{project.leader}</span>
            </div>
            <div>
              <label className="block text-[10px] text-gray-600 font-bold uppercase">
                FECHA LÍMITE
              </label>
              <span className="text-sm font-medium">
                {project.deadline === "-"
                  ? "-"
                  : format(new Date(project.deadline), "dd/MM/yyyy", { locale: es })}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse mt-5">
            <thead>
              <tr>
                <th className="text-left p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[30%]">
                  Tarea / Actividad
                </th>
                <th className="text-left p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[15%]">
                  Responsable
                </th>
                <th className="text-left p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[12%]">
                  Inicio
                </th>
                <th className="text-left p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[12%]">
                  Fin
                </th>
                <th className="text-center p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[8%]">
                  Días
                </th>
                <th className="text-left p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[15%]">
                  Estado
                </th>
                <th className="text-center p-2.5 text-xs uppercase tracking-wide text-white bg-[#2c3e50] border border-[#2c3e50] w-[5%]"></th>
              </tr>
            </thead>
            <tbody>
              {project.tasks.map((task, index) => (
                <tr key={index}>
                  <td className="p-2 border border-gray-200">
                    <input
                      type="text"
                      value={task.name}
                      onChange={(e) => handleUpdateTask(index, "name", e.target.value)}
                      className="w-full border-none p-1 bg-transparent text-sm focus:bg-gray-100 focus:outline-none"
                      placeholder="Nombre de la tarea"
                    />
                  </td>
                  <td className="p-2 border border-gray-200">
                    <select
                      value={task.resp}
                      onChange={(e) => handleUpdateTask(index, "resp", e.target.value)}
                      className="w-full border-none p-1 bg-transparent text-sm focus:bg-gray-100 focus:outline-none"
                    >
                      <option value="">--</option>
                      {userData?.collaborators.map((collab, i) => (
                        <option key={i} value={collab}>
                          {collab}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="p-2 border border-gray-200">
                    <input
                      type="date"
                      value={task.start}
                      onChange={(e) => handleUpdateTask(index, "start", e.target.value)}
                      className="w-full border-none p-1 bg-transparent text-sm focus:bg-gray-100 focus:outline-none"
                    />
                  </td>
                  <td className="p-2 border border-gray-200">
                    <input
                      type="date"
                      value={task.end}
                      onChange={(e) => handleUpdateTask(index, "end", e.target.value)}
                      className="w-full border-none p-1 bg-transparent text-sm focus:bg-gray-100 focus:outline-none"
                    />
                  </td>
                  <td className="p-2 border border-gray-200 text-center text-xs font-bold">
                    {calculateDays(task.start, task.end)}
                  </td>
                  <td className="p-2 border border-gray-200">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleUpdateStatus(index, e.target.value as Task["status"])
                      }
                      className={`w-full border-none p-1 rounded text-xs font-semibold text-white text-center uppercase cursor-pointer ${getStatusClass(
                        task.status
                      )}`}
                    >
                      <option value="pending">Pendiente</option>
                      <option value="progress">En Curso</option>
                      <option value="complete">Completo</option>
                      <option value="delayed">Atrasado</option>
                    </select>
                  </td>
                  <td className="p-2 border border-gray-200 text-center">
                    <button
                      onClick={() => handleDeleteTask(index)}
                      className="text-danger hover:text-red-700 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 text-center text-sm text-gray-400 border-t border-gray-200 pt-2.5">
          Documento generado por {userData?.companyName || "ProManager SV"}
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <Button
          variant="secondary"
          fullWidth
          icon={Plus}
          onClick={handleAddTask}
        >
          Agregar Nueva Fila de Tarea
        </Button>
      </div>
    </div>
  );
}

