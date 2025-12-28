export interface User {
  companyName: string;
  email: string;
  photoURL?: string;
  collaborators: string[];
}

export interface Task {
  id?: string;
  name: string;
  resp: string;
  start: string;
  end: string;
  status: "pending" | "progress" | "complete" | "delayed";
}

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  leader: string;
  deadline: string;
  tasks: Task[];
  createdAt?: any; // Firestore Timestamp
  updatedAt?: any; // Firestore Timestamp
}

export interface Event {
  id: string;
  ownerId: string;
  title: string;
  type: "meeting" | "reminder";
  start: string;
  end: string;
  createdAt?: any; // Firestore Timestamp
}

export interface ProjectFormData {
  name: string;
  description: string;
  leader: string;
  deadline: string;
}

