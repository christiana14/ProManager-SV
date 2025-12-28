"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/lib/stores/authStore";
import { useProjectStore } from "@/lib/stores/projectStore";
import { useUserStore } from "@/lib/stores/userStore";
import { Button } from "@/components/ui/Button";
import { Building, Database, AlertTriangle, Download, Upload, Trash2 } from "lucide-react";
import { updateUser } from "@/lib/firebase/firestore";
import { format } from "date-fns";

export default function SettingsPage() {
  const { user, userData, refreshUserData } = useAuthStore();
  const { projects, events } = useProjectStore();
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userData) {
      setCompanyName(userData.companyName || "");
    }
  }, [userData]);

  const handleSaveCompanyName = async () => {
    if (!user || !companyName.trim()) return;
    setLoading(true);
    try {
      await updateUser(user.uid, { companyName: companyName.trim() });
      await refreshUserData();
      alert("Guardado.");
    } catch (error) {
      alert("Error al guardar.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportDatabase = () => {
    if (!user || !userData) return;

    const exportData = {
      companyName: userData.companyName,
      collaborators: userData.collaborators || [],
      projects: projects.map((p) => ({
        id: p.id,
        name: p.name,
        desc: p.description,
        leader: p.leader,
        deadline: p.deadline,
        tasks: p.tasks.map((t) => ({
          name: t.name,
          resp: t.resp,
          start: t.start,
          end: t.end,
          status: t.status,
        })),
      })),
      events: events.map((e) => ({
        id: e.id,
        name: e.title,
        type: e.type,
        start: e.start,
        end: e.end,
      })),
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `Backup_SVManager_${format(new Date(), "yyyy-MM-dd")}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportDatabase = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const importedData = JSON.parse(event.target?.result as string);

        if (
          !confirm(
            "Esto reemplazará todos tus datos actuales con los del archivo. ¿Continuar?"
          )
        ) {
          return;
        }

        // Importar datos
        // Esto requiere implementar funciones de importación masiva en Firestore
        // Por ahora mostramos un mensaje
        alert(
          "Funcionalidad de importación masiva en desarrollo. Por favor, contacta al administrador."
        );
      } catch (error) {
        alert("Error al leer el archivo. Asegúrate que sea un backup válido.");
      }
    };
    reader.readAsText(file);
    // Reset input
    e.target.value = "";
  };

  const handleResetSystem = async () => {
    if (!confirm("PELIGRO: Se borrará TODO. ¿Seguro?")) return;
    if (!confirm("¿Estás completamente seguro? Esta acción no se puede deshacer.")) return;

    // Esto requiere implementar función de borrado masivo
    alert("Funcionalidad de reset en desarrollo. Por favor, contacta al administrador.");
  };

  return (
    <div className="p-10 animate-fadeIn">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Configuración</h1>
        <p className="text-sm text-text-light">Ajustes del sistema y base de datos.</p>
      </header>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
        {/* General Settings */}
        <div className="bg-white rounded-lg p-8 border border-border">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2.5">
            <Building className="w-5 h-5" />
            General
          </h3>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-text-main mb-2">
              Nombre de la Empresa
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Servicios Tecnológicos SV"
              className="w-full px-3 py-2.5 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent text-sm"
            />
          </div>
          <Button
            variant="primary"
            onClick={handleSaveCompanyName}
            disabled={loading}
          >
            Guardar Nombre
          </Button>
        </div>

        {/* Database Settings */}
        <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2.5">
            <Database className="w-5 h-5" />
            Base de Datos
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Guarda una copia de seguridad de todos tus proyectos y eventos en un archivo, o
            restaura datos previos.
          </p>
          <div className="flex gap-2.5 flex-wrap">
            <Button variant="outline" icon={Download} onClick={handleExportDatabase}>
              Descargar Backup
            </Button>
            <div className="relative overflow-hidden inline-block">
              <Button variant="secondary" icon={Upload}>
                Restaurar Backup
              </Button>
              <input
                type="file"
                accept=".json"
                onChange={handleImportDatabase}
                className="absolute left-0 top-0 opacity-0 w-full h-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 rounded-lg p-8 border border-red-300">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2.5 text-danger">
            <AlertTriangle className="w-5 h-5" />
            Zona de Peligro
          </h3>
          <p className="text-sm text-gray-700 mb-4">
            Estas acciones no se pueden deshacer.
          </p>
          <Button
            variant="danger-outline"
            fullWidth
            icon={Trash2}
            onClick={handleResetSystem}
          >
            Borrar Todo y Reiniciar
          </Button>
        </div>
      </div>
    </div>
  );
}

