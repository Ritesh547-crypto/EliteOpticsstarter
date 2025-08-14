import { useEffect, useState } from 'react'
import { listProducts } from '../services/products'
import { addToCart } from '../services/cart'

function Card({ p, onAdd }) {
  return (
    <div className="card">
      {p.imageUrl && <img src={p.imageUrl} alt={p.name} style={{width:'100%', height:180, objectFit:'cover', borderRadius:8}} />}
      <h3>{p.name}</h3>
      <p>₹ {p.price?.toFixed(2)}</p>
      <button className="btn primary" onClick={() => onAdd(p)}>Add to cart</button>
    </div>
  )
}

export default function ProductList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listProducts().then(setItems).finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading...</div>
  return (
    <div className="grid">
      {items.map(p => <Card key={p.id} p={p} onAdd={(prod)=>{ addToCart(prod); alert('Added to cart') }} />)}
    </div>
  )
}
