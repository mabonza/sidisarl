import {
  collection, addDoc, getDocs, doc, updateDoc,
  query, where, orderBy, serverTimestamp,
} from 'firebase/firestore'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../firebase'

const COL = 'applications'

export async function uploadCV(jobId, file, onProgress) {
  const timestamp = Date.now()
  const path = `applications/${jobId}/${timestamp}-${file.name}`
  const storageRef = ref(storage, path)
  const task = uploadBytesResumable(storageRef, file)

  return new Promise((resolve, reject) => {
    task.on(
      'state_changed',
      (snap) => {
        const pct = Math.round((snap.bytesTransferred / snap.totalBytes) * 100)
        if (onProgress) onProgress(pct)
      },
      reject,
      async () => {
        const url = await getDownloadURL(task.snapshot.ref)
        resolve(url)
      },
    )
  })
}

export async function submitApplication(applicationData) {
  return addDoc(collection(db, COL), {
    ...applicationData,
    status: 'new',
    createdAt: serverTimestamp(),
  })
}

export async function getApplications(jobId = null, status = null) {
  let constraints = [orderBy('createdAt', 'desc')]
  if (jobId) constraints.push(where('jobId', '==', jobId))
  if (status) constraints.push(where('status', '==', status))
  const q = query(collection(db, COL), ...constraints)
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function updateApplicationStatus(appId, status) {
  return updateDoc(doc(db, COL, appId), { status, updatedAt: serverTimestamp() })
}
