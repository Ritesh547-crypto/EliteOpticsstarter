import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const { register } = useAuth()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await register(email, password, name || 'User')
      nav('/products')
    } catch (e) {
      setError(e.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="container" style={{maxWidth: 420}}>
      <h2>Create account</h2>
      <form onSubmit={onSubmit} className="card" style={{display:'grid', gap:12}}>
        {error && <div className="badge" role="alert">{error}</div>}
        <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn primary" disabled={loading}>{loading ? 'Please wait' : 'Register'}</button>
        <div>Already have an account? <Link to="/login">Login</Link></div>
      </form>
    </div>
  )
}
