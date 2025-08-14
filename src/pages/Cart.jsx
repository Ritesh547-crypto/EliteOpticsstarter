import { useEffect, useState } from 'react'
import { loadCart, updateQty, removeFromCart, clearCart } from '../services/cart'

export default function Cart() {
  const [cart, setCart] = useState([])
  useEffect(() => { setCart(loadCart()) }, [])

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <div>
      <h2>Your cart</h2>
      {cart.length === 0 && <p>Cart is empty.</p>}
      {cart.map(item => (
        <div key={item.id} className="card" style={{display:'flex', gap:12, alignItems:'center'}}>
          {item.imageUrl && <img src={item.imageUrl} style={{width:80, height:60, objectFit:'cover', borderRadius:6}} />}
          <div style={{flex:1}}>
            <div><strong>{item.name}</strong></div>
            <div>₹ {item.price?.toFixed(2)}</div>
          </div>
          <input className="input" style={{width:80}} type="number" min="1" value={item.qty} onChange={e=>{
            const qty = Math.max(1, Number(e.target.value))
            setCart(updateQty(item.id, qty))
          }} />
          <button className="btn" onClick={()=>setCart(removeFromCart(item.id))}>Remove</button>
        </div>
      ))}
      {cart.length > 0 && (
        <div className="card" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <strong>Total: ₹ {total.toFixed(2)}</strong>
          <button className="btn primary" onClick={()=>{ clearCart(); setCart([]); alert('Order placed (demo)') }}>Checkout</button>
        </div>
      )}
    </div>
  )
}
