"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { initialize, initialized, user } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (!initialized) return;

    const isProtectedRoute = pathname?.startsWith("/dashboard") ||
      pathname?.startsWith("/calendar") ||
      pathname?.startsWith("/projects") ||
      pathname?.startsWith("/settings");

    if (isProtectedRoute && !user) {
      router.push("/login");
    } else if (pathname === "/login" && user) {
      router.push("/dashboard");
    }
  }, [initialized, user, pathname, router]);

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-body">
        <div className="text-text-light">Cargando...</div>
      </div>
    );
  }

  return <>{children}</>;
}

