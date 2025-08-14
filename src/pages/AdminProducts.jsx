import { useEffect, useState } from 'react'
import { addProduct, listProducts, deleteProduct, updateProduct } from '../services/products'

export default function AdminProducts() {
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name:'', price:'', description:'', imageFile:null })
  const [loading, setLoading] = useState(false)

  async function refresh() {
    setItems(await listProducts())
  }
  useEffect(() => { refresh() }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await addProduct(form)
      setForm({ name:'', price:'', description:'', imageFile:null })
      await refresh()
      alert('Product added')
    } catch (e) { alert(e.message) } finally { setLoading(false) }
  }

  return (
    <div>
      <h2>Admin Products</h2>
      <form onSubmit={onSubmit} className="card" style={{display:'grid', gap:10, maxWidth:600}}>
        <input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input className="input" placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form, price:e.target.value})} />
        <textarea className="input" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <input type="file" onChange={e=>setForm({...form, imageFile: e.target.files?.[0] || null})} />
        <button className="btn primary" disabled={loading}>{loading ? 'Saving...' : 'Add Product'}</button>
      </form>

      <div style={{marginTop:16}} className="grid">
        {items.map(p => (
          <div key={p.id} className="card">
            {p.imageUrl && <img src={p.imageUrl} alt={p.name} style={{width:'100%', height:160, objectFit:'cover', borderRadius:8}} />}
            <h3>{p.name}</h3>
            <p>₹ {p.price?.toFixed(2)}</p>
            <div style={{display:'flex', gap:8}}>
              <button className="btn" onClick={async ()=>{
                const name = prompt('New name', p.name) || p.name
                const price = Number(prompt('New price', p.price) || p.price)
                await updateProduct(p.id, { name, price })
                await refresh()
              }}>Edit</button>
              <button className="btn" onClick={async ()=>{
                if (confirm('Delete this product?')) { await deleteProduct(p.id); await refresh() }
              }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
