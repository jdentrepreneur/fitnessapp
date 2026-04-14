import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

export const signUp = async (email, password, profileData) => {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName: profileData.name });
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    email,
    name: profileData.name,
    level: profileData.level || 'beginner',
    goal: profileData.goal || 'maintenance',
    age: profileData.age || null,
    weight: profileData.weight || null,
    height: profileData.height || null,
    streak: 0,
    lastWorkoutDate: null,
    totalSessions: 0,
    role: 'member',
    createdAt: serverTimestamp(),
  });
  return user;
};

export const signIn = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

export const signOut = () => firebaseSignOut(auth);

export const onAuthChange = (callback) => onAuthStateChanged(auth, callback);

export const getCurrentUserDoc = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
};
