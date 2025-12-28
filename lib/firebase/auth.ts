import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut as firebaseSignOut,
  User,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "./config";

const googleProvider = new GoogleAuthProvider();

if (!auth) {
  throw new Error("Firebase Auth not initialized. Make sure you're running in a browser environment.");
}

export const signInWithEmail = async (email: string, password: string) => {
  if (!auth) throw new Error("Auth not initialized");
  return await signInWithEmailAndPassword(auth, email, password);
};

export const signUpWithEmail = async (
  email: string,
  password: string,
  companyName: string
) => {
  if (!auth) throw new Error("Auth not initialized");
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );
  if (userCredential.user) {
    await updateProfile(userCredential.user, {
      displayName: companyName,
    });
  }
  return userCredential;
};

export const signInWithGoogle = async () => {
  if (!auth) throw new Error("Auth not initialized");
  return await signInWithPopup(auth, googleProvider);
};

export const signOut = async () => {
  if (!auth) throw new Error("Auth not initialized");
  return await firebaseSignOut(auth);
};

export const getCurrentUser = (): Promise<User | null> => {
  if (!auth) return Promise.resolve(null);
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

export { auth };

