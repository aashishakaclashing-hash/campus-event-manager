import {
  doc,
  getDoc,
  runTransaction,
  updateDoc,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";

import { db } from "./firebase";

// Get student registration once
export async function getStudentRegistration(uid) {
  const studentRef = doc(db, "students", uid);
  const studentSnap = await getDoc(studentRef);

  if (studentSnap.exists()) {
    return studentSnap.data();
  }

  return null;
}

// Subscribe to live student registration updates
export function subscribeToStudentRegistration(uid, onUpdate, onError) {
  const studentRef = doc(db, "students", uid);

  return onSnapshot(
    studentRef,
    (studentSnap) => {
      onUpdate(studentSnap.exists() ? studentSnap.data() : null);
    },
    onError
  );
}

// Register student with globally unique roll number
export async function registerStudent(uid, studentData) {
  const normalizedRollNumber = studentData.rollNumber.trim().toUpperCase();

  if (!normalizedRollNumber || normalizedRollNumber.includes("/")) {
    throw new Error("Please enter a valid roll number.");
  }

  const studentRef = doc(db, "students", uid);
  const rollNumberRef = doc(db, "rollNumbers", normalizedRollNumber);

  await runTransaction(db, async (transaction) => {
    const studentSnap = await transaction.get(studentRef);
    const rollNumberSnap = await transaction.get(rollNumberRef);

    if (studentSnap.exists()) {
      throw new Error("Student is already registered.");
    }

    if (rollNumberSnap.exists()) {
      throw new Error("This roll number is already registered.");
    }

    transaction.set(studentRef, {
      ...studentData,
      rollNumber: normalizedRollNumber,
      registeredAt: serverTimestamp(),
      status: "Registered"
    });

    transaction.set(rollNumberRef, {
      studentId: uid,
      rollNumber: normalizedRollNumber,
      createdAt: serverTimestamp()
    });
  });

  return true;
}

// Mark student as checked in
export async function markStudentCheckedIn(uid) {
  const studentRef = doc(db, "students", uid);

  await updateDoc(studentRef, {
    status: "Checked In"
  });

  return true;
}