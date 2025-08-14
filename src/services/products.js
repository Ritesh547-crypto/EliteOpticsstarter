import { db, storage } from '../auth/firebase'
import { 
  collection, addDoc, getDocs, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy 
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

export async function listProducts() {
  const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'))
  const snap = await getDocs(q)
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function addProduct({ name, price, imageFile, description }) {
  let imageUrl = ''
  if (imageFile) {
    const r = ref(storage, `products/${Date.now()}_${imageFile.name}`)
    await uploadBytes(r, imageFile)
    imageUrl = await getDownloadURL(r)
  }
  const docRef = await addDoc(collection(db, 'products'), {
    name, price: Number(price), imageUrl, description: description || '', createdAt: serverTimestamp()
  })
  return docRef.id
}

export async function updateProduct(id, data) {
  const refDoc = doc(db, 'products', id)
  await updateDoc(refDoc, data)
}

export async function deleteProduct(id) {
  const refDoc = doc(db, 'products', id)
  await deleteDoc(refDoc)
}
