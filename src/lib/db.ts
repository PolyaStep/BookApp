import { db } from "./firebase";
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  setDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import type { Unsubscribe, DocumentData } from "firebase/firestore";

export interface Lesson {
  id: string;
  title: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export function watchLessons(uid: string, cb: (docs: Lesson[]) => void): Unsubscribe {
  const q = query(
    collection(db, "users", uid, "lessons"),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(q, (snap) => {
    const lessons: Lesson[] = snap.docs.map((d) => {
      const data = d.data() as DocumentData;

      const title = (data.title as string | undefined) ?? "";
      const createdAt = (data.createdAt as Timestamp | undefined) ?? null;
      const updatedAt = (data.updatedAt as Timestamp | undefined) ?? null;

      return { id: d.id, title, createdAt, updatedAt };
    });

    cb(lessons);
  });
}

export async function addLesson(uid: string, title: string) {
  return addDoc(collection(db, "users", uid, "lessons"), {
    title,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateLesson(uid: string, lessonId: string, title: string) {
  return setDoc(
    doc(db, "users", uid, "lessons", lessonId),
    { title, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export async function deleteLesson(uid: string, lessonId: string) {
  return deleteDoc(doc(db, "users", uid, "lessons", lessonId));
}
