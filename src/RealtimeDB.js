import { app } from "./Firebase";
import { getDatabase, ref, onValue } from "firebase/database";

const RealtimeDB = getDatabase(app);

export const getLocation = (id, callback) => {
  if (!id) return;

  const vehicleRef = ref(RealtimeDB, `vehicles/${id}`);

  // Subscribe to updates
  const unsubscribe = onValue(vehicleRef, (snapshot) => {
    const data = snapshot.val();

    if (data && typeof data.lat === "number" && typeof data.long === "number") {
      callback([data.lat, data.long]);
    } else {
      console.warn("No valid location data for vehicle:", id, data);
    }
  });

  // Return the unsubscribe function directly
  return unsubscribe;
};
