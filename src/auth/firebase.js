import { initializeApp } from 'firebase/app'
import { getAuth, onIdTokenChanged, setPersistence, browserLocalPersistence } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyAFYXjkwJzC9ekCD6iklKEXXuHSf9FEzOg",
  authDomain: "eliteoptics-245.firebaseapp.com",
  projectId: "eliteoptics-245",
  storageBucket: "eliteoptics-245.firebasestorage.app",
  messagingSenderId: "304743350257",
  appId: "1:304743350257:web:a236d5c9e44dc92ced0e50",
  measurementId: "G-F40V4HE6Q4" // optional
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
setPersistence(auth, browserLocalPersistence)

export const db = getFirestore(app)
export const storage = getStorage(app)

export function waitForAuthInit() {
  return new Promise(resolve => {
    const unsub = onIdTokenChanged(auth, () => {
      unsub(); resolve();
    })
  })
}
