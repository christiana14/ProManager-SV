import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
  addDoc,
  onSnapshot,
  QuerySnapshot,
} from "firebase/firestore";
import { db } from "./config";
import { User, Project, Event } from "@/types";

// Users
export const getUser = async (uid: string): Promise<User | null> => {
  if (!db) return null;
  const userDoc = await getDoc(doc(db, "users", uid));
  if (userDoc.exists()) {
    return userDoc.data() as User;
  }
  return null;
};

export const createUser = async (uid: string, userData: User): Promise<void> => {
  if (!db) return;
  await setDoc(doc(db, "users", uid), userData);
};

export const updateUser = async (uid: string, userData: Partial<User>): Promise<void> => {
  if (!db) return;
  await updateDoc(doc(db, "users", uid), userData);
};

// Projects
export const getProjects = async (ownerId: string): Promise<Project[]> => {
  if (!db) return [];
  const q = query(collection(db, "projects"), where("ownerId", "==", ownerId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as Project)
  );
};

export const subscribeToProjects = (
  ownerId: string,
  callback: (projects: Project[]) => void
): (() => void) => {
  if (!db) return () => {};
  const q = query(collection(db, "projects"), where("ownerId", "==", ownerId));
  
  return onSnapshot(q, (snapshot: QuerySnapshot) => {
    const projects = snapshot.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() } as Project)
    );
    callback(projects);
  });
};

export const getProject = async (projectId: string): Promise<Project | null> => {
  if (!db) return null;
  const projectDoc = await getDoc(doc(db, "projects", projectId));
  if (projectDoc.exists()) {
    return { id: projectDoc.id, ...projectDoc.data() } as Project;
  }
  return null;
};

export const createProject = async (project: Omit<Project, "id">): Promise<string> => {
  if (!db) throw new Error("Firestore not initialized");
  const docRef = await addDoc(collection(db, "projects"), {
    ...project,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
  return docRef.id;
};

export const updateProject = async (
  projectId: string,
  projectData: Partial<Project>
): Promise<void> => {
  if (!db) return;
  await updateDoc(doc(db, "projects", projectId), {
    ...projectData,
    updatedAt: Timestamp.now(),
  });
};

export const deleteProject = async (projectId: string): Promise<void> => {
  if (!db) return;
  await deleteDoc(doc(db, "projects", projectId));
};

// Events
export const getEvents = async (ownerId: string): Promise<Event[]> => {
  if (!db) return [];
  const q = query(collection(db, "events"), where("ownerId", "==", ownerId));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as Event)
  );
};

export const subscribeToEvents = (
  ownerId: string,
  callback: (events: Event[]) => void
): (() => void) => {
  if (!db) return () => {};
  const q = query(collection(db, "events"), where("ownerId", "==", ownerId));
  
  return onSnapshot(q, (snapshot: QuerySnapshot) => {
    const events = snapshot.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() } as Event)
    );
    callback(events);
  });
};

export const createEvent = async (event: Omit<Event, "id">): Promise<string> => {
  if (!db) throw new Error("Firestore not initialized");
  const docRef = await addDoc(collection(db, "events"), {
    ...event,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
};

export const updateEvent = async (
  eventId: string,
  eventData: Partial<Event>
): Promise<void> => {
  if (!db) return;
  await updateDoc(doc(db, "events", eventId), eventData);
};

export const deleteEvent = async (eventId: string): Promise<void> => {
  if (!db) return;
  await deleteDoc(doc(db, "events", eventId));
};

