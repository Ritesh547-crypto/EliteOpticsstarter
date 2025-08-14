import React, { createContext, useContext, useEffect, useState } from 'react'
import { auth, db, waitForAuthInit } from './firebase'
import { 
  onAuthStateChanged, 
  signOut, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile 
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [claims, setClaims] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    waitForAuthInit().then(() => {
      onAuthStateChanged(auth, async (u) => {
        setUser(u || null)
        if (u) {
          const token = await u.getIdTokenResult(true)
          setClaims(token.claims || {})
        } else {
          setClaims(null)
        }
        setLoading(false)
      })
    })
  }, [])

  const value = {
    user,
    loading,
    isAdmin: !!(claims && claims.admin === true),
    async register(email, password, displayName='User') {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName })
      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        email,
        displayName,
        createdAt: serverTimestamp(),
        role: 'user'
      })
      return cred.user
    },
    async login(email, password) {
      await signInWithEmailAndPassword(auth, email, password)
    },
    async signOutUser() {
      await signOut(auth)
    }
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
