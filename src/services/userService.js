import {
  doc, getDoc, getDocs, updateDoc, collection, query, orderBy,
} from 'firebase/firestore';
import { db } from './firebase';

export const getUser = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { uid: snap.id, ...snap.data() } : null;
};

export const updateUser = (uid, data) =>
  updateDoc(doc(db, 'users', uid), data);

export const getAllUsers = async () => {
  const snap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => ({ uid: d.id, ...d.data() }));
};

export const updateStreak = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return;
  const userData = snap.data();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastDate = userData.lastWorkoutDate?.toDate?.();
  let streak = userData.streak || 0;

  if (lastDate) {
    const last = new Date(lastDate);
    last.setHours(0, 0, 0, 0);
    const diff = (today - last) / (1000 * 60 * 60 * 24);
    if (diff === 1) streak += 1;
    else if (diff > 1) streak = 1;
  } else {
    streak = 1;
  }

  await updateDoc(doc(db, 'users', uid), {
    streak,
    lastWorkoutDate: new Date(),
    totalSessions: (userData.totalSessions || 0) + 1,
  });
  return streak;
};
