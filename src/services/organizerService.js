import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

export async function checkOrganizer(uid) {
  try {
    const organizerRef = doc(db, "organizers", uid);
    const organizerSnap = await getDoc(organizerRef);

    if (!organizerSnap.exists()) {
      return false;
    }

    const organizerData = organizerSnap.data();

    return (
      organizerData.role === "organizer" &&
      organizerData.active === true
    );
  } catch (error) {
    console.error("Organizer Check Error:", error);
    throw error;
  }
}