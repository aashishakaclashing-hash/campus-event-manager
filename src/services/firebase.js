import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyDXkljWorykQgVtxLNDJj9oxGJxSZRkJEk",
  authDomain: "campus-event-manger.firebaseapp.com",
  projectId: "campus-event-manger",
  storageBucket: "campus-event-manger.firebasestorage.app",
  messagingSenderId: "150983077709",
  appId: "1:150983077709:web:efbd4d6750d58e9b51d104"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;