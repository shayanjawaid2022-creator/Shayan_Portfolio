import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';

// ─── Profile ────────────────────────────────────────────────
export const getProfile = () => getDoc(doc(db, 'profile', 'main'));

export const updateProfile = (data) =>
  setDoc(doc(db, 'profile', 'main'), data, { merge: true });

export const subscribeProfile = (callback) =>
  onSnapshot(doc(db, 'profile', 'main'), (snap) =>
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null)
  );

// ─── Projects ───────────────────────────────────────────────
export const subscribeProjects = (callback) => {
  const q = query(collection(db, 'projects'), orderBy('order', 'asc'));
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

export const addProject = (data) =>
  addDoc(collection(db, 'projects'), {
    ...data,
    visible: true,
    createdAt: serverTimestamp(),
  });

export const updateProject = (id, data) =>
  updateDoc(doc(db, 'projects', id), data);

export const deleteProject = (id) => deleteDoc(doc(db, 'projects', id));

// ─── Categories ─────────────────────────────────────────────
export const subscribeCategories = (callback) => {
  const q = query(collection(db, 'categories'), orderBy('order', 'asc'));
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

export const addCategory = (data) =>
  addDoc(collection(db, 'categories'), data);

export const updateCategory = (id, data) =>
  updateDoc(doc(db, 'categories', id), data);

export const deleteCategory = (id) => deleteDoc(doc(db, 'categories', id));

// ─── Services ───────────────────────────────────────────────
export const subscribeServices = (callback) => {
  const q = query(collection(db, 'services'), orderBy('order', 'asc'));
  return onSnapshot(q, (snap) =>
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  );
};

export const addService = (data) => addDoc(collection(db, 'services'), data);

export const updateService = (id, data) =>
  updateDoc(doc(db, 'services', id), data);

export const deleteService = (id) => deleteDoc(doc(db, 'services', id));

// ─── Settings ───────────────────────────────────────────────
export const subscribeSettings = (callback) =>
  onSnapshot(doc(db, 'settings', 'main'), (snap) =>
    callback(snap.exists() ? { id: snap.id, ...snap.data() } : null)
  );

export const updateSettings = (data) =>
  setDoc(doc(db, 'settings', 'main'), data, { merge: true });
