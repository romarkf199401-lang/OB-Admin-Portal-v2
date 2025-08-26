// firebaseClient.js
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, set } from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DB_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

// Listen to sheet data
export const subscribeToSheetData = (callback) => {
  const dataRef = ref(db, "sheetData");
  onValue(dataRef, (snapshot) => {
    callback(snapshot.val());
  });
};

// Update data (Next.js → Firebase → Sheet)
export const updateSheetData = async (newData) => {
  const dataRef = ref(db, "sheetData");
  await set(dataRef, newData);
};
