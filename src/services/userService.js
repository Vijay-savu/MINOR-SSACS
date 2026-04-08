import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query
} from "firebase/firestore";
import { db } from "../firebase/config";

export function subscribeToUsers(onUsers, onError) {
  const usersQuery = query(collection(db, "users"), orderBy("userId", "asc"));

  return onSnapshot(
    usersQuery,
    (snapshot) => {
      const users = snapshot.docs.map((userDoc) => ({
        id: userDoc.id,
        ...userDoc.data()
      }));

      onUsers(users);
    },
    onError
  );
}

export function addUser(userData) {
  return addDoc(collection(db, "users"), {
    ...userData,
    createdAt: new Date().toISOString()
  });
}

export function deleteUser(userDocumentId) {
  return deleteDoc(doc(db, "users", userDocumentId));
}
