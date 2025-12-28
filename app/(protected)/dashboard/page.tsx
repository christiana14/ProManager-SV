"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useProjectStore } from "@/lib/stores/projectStore";
import { useAuthStore } from "@/lib/stores/authStore";
import { KPICard } from "@/components/dashboard/KPICard";
import { ProjectCard } from "@/components/dashboard/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { Button } from "@/components/ui/Button";
import { Plus, FolderOpen, CheckCircle, AlertTriangle } from "lucide-react";
import { Project } from "@/types";

export default function DashboardPage() {
  const router = useRouter();
  const { projects, createProject } = useProjectStore();
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalProjects, globalCompliance, delayedTasks } = useMemo(() => {
    let totalTasks = 0;
    let completedTasks = 0;
    let delayed = 0;

    projects.forEach((p) => {
      totalTasks += p.tasks.length;
      completedTasks += p.tasks.filter((t) => t.status === "complete").length;
      delayed += p.tasks.filter((t) => t.status === "delayed").length;
    });

    const compliance = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return {
      totalProjects: projects.length,
      globalCompliance: compliance,
      delayedTasks: delayed,
    };
  }, [projects]);

  const handleCreateProject = async (formData: any) => {
    if (!user) return;

    const newProject: Omit<Project, "id"> = {
      ownerId: user.uid,
      name: formData.name,
      description: formData.description || "-",
      leader: formData.leader || "-",
      deadline: formData.deadline || "-",
      tasks: [],
    };

    await createProject(newProject);
  };

  return (
    <div className="p-10 animate-fadeIn">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Visión General</h1>
          <p className="text-sm text-text-light">Panel de control operativo.</p>
        </div>
        <Button variant="primary" size="lg" icon={Plus} onClick={() => setIsModalOpen(true)}>
          Nuevo Proyecto
        </Button>
      </header>

      <div className="grid grid-cols-3 gap-6 mb-12">
        <KPICard
          icon={FolderOpen}
          iconColor="blue"
          value={totalProjects}
          label="Proyectos Activos"
        />
        <KPICard
          icon={CheckCircle}
          iconColor="green"
          value={`${globalCompliance}%`}
          label="Cumplimiento Global"
        />
        <KPICard
          icon={AlertTriangle}
          iconColor="red"
          value={delayedTasks}
          label="Tareas Atrasadas"
        />
      </div>

      <h3 className="text-lg font-semibold text-text-main mb-6">Mis Proyectos</h3>

      {projects.length === 0 ? (
        <div className="text-center py-16 px-8 bg-white rounded-lg border border-dashed border-gray-300">
          <FolderOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No hay proyectos activos</h3>
          <p className="text-sm text-text-light mb-6">
            Comienza creando un nuevo plan de trabajo para tu equipo.
          </p>
          <Button variant="outline" onClick={() => setIsModalOpen(true)}>
            Crear Primer Proyecto
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => router.push(`/projects/${project.id}`)}
            />
          ))}
        </div>
      )}

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateProject}
      />
    </div>
  );
}

