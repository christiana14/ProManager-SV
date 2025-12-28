import { create } from "zustand";
import { User } from "@/types";
import { updateUser as updateUserFirestore } from "@/lib/firebase/firestore";

interface UserState {
  updateUser: (uid: string, userData: Partial<User>) => Promise<void>;
  addCollaborator: (uid: string, collaborator: string) => Promise<void>;
  removeCollaborator: (uid: string, index: number) => Promise<void>;
}

export const useUserStore = create<UserState>(() => ({
  updateUser: async (uid: string, userData: Partial<User>) => {
    await updateUserFirestore(uid, userData);
  },

  addCollaborator: async (uid: string, collaborator: string) => {
    // Esta función será usada en el componente, necesitamos el userData actual
    // Por ahora solo definimos la interfaz
  },

  removeCollaborator: async (uid: string, index: number) => {
    // Similar a addCollaborator
  },
}));

