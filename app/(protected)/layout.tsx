"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/stores/authStore";
import { useProjectStore } from "@/lib/stores/projectStore";
import { Sidebar } from "@/components/layout/Sidebar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, initialized, initialize } = useAuthStore();
  const { subscribe, unsubscribe } = useProjectStore();

  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  useEffect(() => {
    if (initialized && !user) {
      router.push("/login");
    } else if (user) {
      subscribe(user.uid);
    }

    return () => {
      unsubscribe();
    };
  }, [initialized, user, router, subscribe, unsubscribe]);

  if (!initialized || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-body">
        <div className="text-text-light">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-bg-body">{children}</main>
    </div>
  );
}

