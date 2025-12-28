import { create } from "zustand";
import { Project, Event } from "@/types";
import {
  subscribeToProjects,
  createProject as createProjectFirestore,
  updateProject as updateProjectFirestore,
  deleteProject as deleteProjectFirestore,
  subscribeToEvents,
  createEvent as createEventFirestore,
  updateEvent as updateEventFirestore,
  deleteEvent as deleteEventFirestore,
} from "@/lib/firebase/firestore";

interface ProjectState {
  projects: Project[];
  events: Event[];
  loading: boolean;
  unsubscribeProjects: (() => void) | null;
  unsubscribeEvents: (() => void) | null;
  setProjects: (projects: Project[]) => void;
  setEvents: (events: Event[]) => void;
  subscribe: (ownerId: string) => void;
  unsubscribe: () => void;
  createProject: (project: Omit<Project, "id">) => Promise<string>;
  updateProject: (projectId: string, projectData: Partial<Project>) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;
  createEvent: (event: Omit<Event, "id">) => Promise<string>;
  updateEvent: (eventId: string, eventData: Partial<Event>) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  events: [],
  loading: false,
  unsubscribeProjects: null,
  unsubscribeEvents: null,

  setProjects: (projects) => set({ projects }),

  setEvents: (events) => set({ events }),

  subscribe: (ownerId: string) => {
    const { unsubscribe } = get();
    unsubscribe(); // Limpiar suscripciones anteriores

    const unsubProjects = subscribeToProjects(ownerId, (projects) => {
      set({ projects });
    });

    const unsubEvents = subscribeToEvents(ownerId, (events) => {
      set({ events });
    });

    set({
      unsubscribeProjects: unsubProjects,
      unsubscribeEvents: unsubEvents,
    });
  },

  unsubscribe: () => {
    const { unsubscribeProjects, unsubscribeEvents } = get();
    if (unsubscribeProjects) unsubscribeProjects();
    if (unsubscribeEvents) unsubscribeEvents();
    set({ unsubscribeProjects: null, unsubscribeEvents: null });
  },

  createProject: async (project: Omit<Project, "id">) => {
    set({ loading: true });
    try {
      const id = await createProjectFirestore(project);
      set({ loading: false });
      return id;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  updateProject: async (projectId: string, projectData: Partial<Project>) => {
    set({ loading: true });
    try {
      await updateProjectFirestore(projectId, projectData);
      set({ loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  deleteProject: async (projectId: string) => {
    set({ loading: true });
    try {
      await deleteProjectFirestore(projectId);
      set({ loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  createEvent: async (event: Omit<Event, "id">) => {
    set({ loading: true });
    try {
      const id = await createEventFirestore(event);
      set({ loading: false });
      return id;
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  updateEvent: async (eventId: string, eventData: Partial<Event>) => {
    set({ loading: true });
    try {
      await updateEventFirestore(eventId, eventData);
      set({ loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  deleteEvent: async (eventId: string) => {
    set({ loading: true });
    try {
      await deleteEventFirestore(eventId);
      set({ loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
}));

