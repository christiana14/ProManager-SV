import { create } from "zustand";
import { User as FirebaseUser } from "firebase/auth";
import { getCurrentUser, signInWithEmail, signUpWithEmail, signInWithGoogle, signOut } from "@/lib/firebase/auth";
import { getUser, createUser } from "@/lib/firebase/firestore";
import { User } from "@/types";

interface AuthState {
  user: FirebaseUser | null;
  userData: User | null;
  loading: boolean;
  initialized: boolean;
  initialize: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (email: string, password: string, companyName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshUserData: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  userData: null,
  loading: false,
  initialized: false,

  initialize: async () => {
    set({ loading: true });
    try {
      const firebaseUser = await getCurrentUser();
      if (firebaseUser) {
        const userData = await getUser(firebaseUser.uid);
        if (!userData) {
          // Crear perfil de usuario si no existe
          const newUserData: User = {
            companyName: firebaseUser.displayName || "Mi Empresa",
            email: firebaseUser.email || "",
            photoURL: firebaseUser.photoURL || undefined,
            collaborators: [],
          };
          await createUser(firebaseUser.uid, newUserData);
          set({ user: firebaseUser, userData: newUserData });
        } else {
          set({ user: firebaseUser, userData });
        }
      }
    } catch (error) {
      console.error("Error initializing auth:", error);
    } finally {
      set({ loading: false, initialized: true });
    }
  },

  loginWithEmail: async (email: string, password: string) => {
    set({ loading: true });
    try {
      const userCredential = await signInWithEmail(email, password);
      const userData = await getUser(userCredential.user.uid);
      set({
        user: userCredential.user,
        userData: userData || null,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  signupWithEmail: async (email: string, password: string, companyName: string) => {
    set({ loading: true });
    try {
      const userCredential = await signUpWithEmail(email, password, companyName);
      const newUserData: User = {
        companyName,
        email: userCredential.user.email || "",
        photoURL: userCredential.user.photoURL || undefined,
        collaborators: [],
      };
      await createUser(userCredential.user.uid, newUserData);
      set({
        user: userCredential.user,
        userData: newUserData,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  loginWithGoogle: async () => {
    set({ loading: true });
    try {
      const userCredential = await signInWithGoogle();
      let userData = await getUser(userCredential.user.uid);
      if (!userData) {
        const newUserData: User = {
          companyName: userCredential.user.displayName || "Mi Empresa",
          email: userCredential.user.email || "",
          photoURL: userCredential.user.photoURL || undefined,
          collaborators: [],
        };
        await createUser(userCredential.user.uid, newUserData);
        userData = newUserData;
      }
      set({
        user: userCredential.user,
        userData,
        loading: false,
      });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  logout: async () => {
    await signOut();
    set({ user: null, userData: null });
  },

  refreshUserData: async () => {
    const { user } = get();
    if (user) {
      const userData = await getUser(user.uid);
      set({ userData });
    }
  },
}));

