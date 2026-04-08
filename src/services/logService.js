import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/config";

export function subscribeToLogs(onLogs, onError) {
  const logsQuery = query(collection(db, "logs"), orderBy("timestamp", "desc"));

  return onSnapshot(
    logsQuery,
    (snapshot) => {
      const logs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      onLogs(logs);
    },
    onError
  );
}
