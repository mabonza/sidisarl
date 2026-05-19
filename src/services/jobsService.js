import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  getDocs, getDoc, query, where, orderBy, serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'

const COL = 'jobs'

export async function getActiveJobs() {
  // Filter client-side to avoid needing a Firestore composite index
  const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .filter((j) => j.isActive === true)
}

export async function getAllJobs() {
  const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getJob(jobId) {
  const snap = await getDoc(doc(db, COL, jobId))
  if (!snap.exists()) throw new Error('Job not found')
  return { id: snap.id, ...snap.data() }
}

export async function createJob(data) {
  return addDoc(collection(db, COL), {
    ...data,
    isActive: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
}

export async function updateJob(jobId, data) {
  return updateDoc(doc(db, COL, jobId), {
    ...data,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteJob(jobId) {
  return deleteDoc(doc(db, COL, jobId))
}

export async function toggleJobActive(jobId, isActive) {
  return updateDoc(doc(db, COL, jobId), { isActive, updatedAt: serverTimestamp() })
}
