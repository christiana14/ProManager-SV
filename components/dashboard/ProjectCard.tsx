import { Project } from "@/types";
import { ChevronRight, UserCircle } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter((t) => t.status === "complete").length;
  const delayedTasks = project.tasks.filter((t) => t.status === "delayed").length;
  const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  let statusBadge = (
    <span className="px-2 py-0.5 rounded text-xs font-semibold uppercase bg-blue-50 text-accent">
      En Proceso
    </span>
  );
  if (delayedTasks > 0) {
    statusBadge = (
      <span className="px-2 py-0.5 rounded text-xs font-semibold uppercase bg-red-50 text-danger">
        Atención
      </span>
    );
  }
  if (progress === 100 && totalTasks > 0) {
    statusBadge = (
      <span className="px-2 py-0.5 rounded text-xs font-semibold uppercase bg-green-50 text-success">
        Completado
      </span>
    );
  }

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg p-6 border border-border shadow-sm transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:border-accent"
    >
      <div className="flex justify-between items-center mb-4">
        {statusBadge}
        <ChevronRight className="w-3 h-3 text-gray-400" />
      </div>
      <h3 className="text-base font-semibold mb-1 text-text-main">{project.name}</h3>
      <p className="text-sm text-text-light mb-4 truncate">{project.description}</p>
      <div className="bg-gray-100 h-1.5 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full bg-success rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between items-center text-xs font-semibold text-gray-600">
        <span>{progress}%</span>
        <span className="flex items-center gap-1">
          <UserCircle className="w-3 h-3" />
          {project.leader}
        </span>
      </div>
    </div>
  );
}

