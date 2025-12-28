import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface KPICardProps {
  icon: LucideIcon;
  iconColor: "blue" | "green" | "red";
  value: string | number;
  label: string;
}

export function KPICard({ icon: Icon, iconColor, value, label }: KPICardProps) {
  const colorClasses = {
    blue: "bg-blue-50 text-accent",
    green: "bg-green-50 text-success",
    red: "bg-red-50 text-danger",
  };

  return (
    <div className="bg-white p-6 rounded-lg flex items-center gap-6 shadow-sm border border-border">
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${colorClasses[iconColor]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <span className="block text-2xl font-bold text-gray-900 leading-none mb-1">{value}</span>
        <span className="text-sm text-text-light">{label}</span>
      </div>
    </div>
  );
}

