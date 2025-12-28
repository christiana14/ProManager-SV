"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import { useUserStore } from "@/lib/stores/userStore";
import { updateUser } from "@/lib/firebase/firestore";
import { Cube, LayoutDashboard, Calendar, Settings, Plus, Trash2, UserCircle } from "lucide-react";

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, userData, refreshUserData } = useAuthStore();
  const [newCollab, setNewCollab] = useState("");

  useEffect(() => {
    if (user && !userData) {
      refreshUserData();
    }
  }, [user, userData, refreshUserData]);

  const handleAddCollaborator = async () => {
    if (!newCollab.trim() || !user || !userData) return;
    
    const updatedCollaborators = [...(userData.collaborators || []), newCollab.trim()];
    await updateUser(user.uid, { collaborators: updatedCollaborators });
    setNewCollab("");
    await refreshUserData();
  };

  const handleDeleteCollaborator = async (index: number) => {
    if (!user || !userData) return;
    if (!confirm("¿Eliminar colaborador?")) return;

    const updatedCollaborators = userData.collaborators.filter((_, i) => i !== index);
    await updateUser(user.uid, { collaborators: updatedCollaborators });
    await refreshUserData();
  };

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="w-[260px] bg-primary text-white flex flex-col p-6 shadow-sidebar z-10">
      {/* Brand */}
      <div className="flex items-center gap-3 mb-10 pb-6 border-b border-white/10">
        <div className="w-[38px] h-[38px] bg-accent rounded-lg flex items-center justify-center text-xl text-white">
          <Cube className="w-5 h-5" />
        </div>
        <div className="flex flex-col font-semibold text-sm leading-tight">
          <span>{userData?.companyName || "ProManager"}</span>
          <span className="text-xs text-gray-400">SV</span>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex flex-col gap-1">
        <button
          onClick={() => router.push("/dashboard")}
          className={`flex items-center gap-3 px-3.5 py-3 text-gray-400 rounded-md transition-all font-medium text-sm ${
            isActive("/dashboard")
              ? "bg-slate-800 text-white border-l-4 border-accent"
              : "hover:bg-white/10 hover:text-white"
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </button>
        <button
          onClick={() => router.push("/calendar")}
          className={`flex items-center gap-3 px-3.5 py-3 text-gray-400 rounded-md transition-all font-medium text-sm ${
            isActive("/calendar")
              ? "bg-slate-800 text-white border-l-4 border-accent"
              : "hover:bg-white/10 hover:text-white"
          }`}
        >
          <Calendar className="w-4 h-4" />
          Calendario
        </button>
        <button
          onClick={() => router.push("/settings")}
          className={`flex items-center gap-3 px-3.5 py-3 text-gray-400 rounded-md transition-all font-medium text-sm ${
            isActive("/settings")
              ? "bg-slate-800 text-white border-l-4 border-accent"
              : "hover:bg-white/10 hover:text-white"
          }`}
        >
          <Settings className="w-4 h-4" />
          Configuración
        </button>
      </nav>

      {/* Team Section */}
      <div className="mt-auto pt-4 border-t border-white/10">
        <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-2.5">
          EQUIPO
        </div>
        <div className="flex gap-1.5 mb-2.5">
          <input
            type="text"
            value={newCollab}
            onChange={(e) => setNewCollab(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddCollaborator()}
            placeholder="Nuevo integrante..."
            className="flex-1 bg-slate-800 border border-slate-700 text-white px-2.5 py-1.5 rounded text-sm outline-none focus:border-accent"
          />
          <button
            onClick={handleAddCollaborator}
            className="bg-accent text-white rounded w-8 h-8 flex items-center justify-center hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-3 h-3" />
          </button>
        </div>
        <ul className="max-h-[150px] overflow-y-auto">
          {userData?.collaborators && userData.collaborators.length > 0 ? (
            userData.collaborators.map((collab, index) => (
              <li
                key={index}
                className="text-sm py-1.5 text-gray-300 flex justify-between items-center group"
              >
                <span className="flex items-center gap-2">
                  <UserCircle className="w-3 h-3" />
                  {collab}
                </span>
                <button
                  onClick={() => handleDeleteCollaborator(index)}
                  className="text-danger opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </li>
            ))
          ) : (
            <div className="text-xs text-gray-500 italic mt-1">Sin colaboradores</div>
          )}
        </ul>
      </div>

      {/* User Profile */}
      <div className="mt-5 p-3 bg-gray-900 rounded-lg flex items-center gap-2.5">
        <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-gray-400">
          <UserCircle className="w-4 h-4" />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
          <strong className="text-sm text-white truncate">
            {user?.displayName || user?.email || "Usuario"}
          </strong>
          <small className="text-xs text-gray-400">Gerente de Proyecto</small>
        </div>
      </div>
    </aside>
  );
}

