import {
  collection, doc, addDoc, getDocs, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp, Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

const DIET_PLANS = 'diet_plans';
const MEAL_LOGS = 'meal_logs';

export const getDietPlan = async (level, goal) => {
  const q = query(
    collection(db, DIET_PLANS),
    where('level', '==', level),
    where('goal', '==', goal)
  );
  const snap = await getDocs(q);
  if (!snap.empty) return { id: snap.docs[0].id, ...snap.docs[0].data() };
  // fallback: get any plan for the level
  const fallback = query(collection(db, DIET_PLANS), where('level', '==', level));
  const fb = await getDocs(fallback);
  return fb.empty ? null : { id: fb.docs[0].id, ...fb.docs[0].data() };
};

export const getAllDietPlans = async () => {
  const snap = await getDocs(collection(db, DIET_PLANS));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const createDietPlan = (data) =>
  addDoc(collection(db, DIET_PLANS), { ...data, createdAt: serverTimestamp() });

export const updateDietPlan = (id, data) =>
  updateDoc(doc(db, DIET_PLANS, id), data);

export const deleteDietPlan = (id) => deleteDoc(doc(db, DIET_PLANS, id));

export const logMeal = (userId, mealData) =>
  addDoc(collection(db, MEAL_LOGS), {
    userId,
    ...mealData,
    date: Timestamp.now(),
  });

export const getMealLogs = async (userId, date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  const q = query(
    collection(db, MEAL_LOGS),
    where('userId', '==', userId),
    where('date', '>=', Timestamp.fromDate(start)),
    where('date', '<=', Timestamp.fromDate(end)),
    orderBy('date', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
