import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const { login } = useAuth()

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      await login(email, password)
      nav('/products')
    } catch (e) {
      setError(e.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="container" style={{maxWidth: 420}}>
      <h2>Login</h2>
      <form onSubmit={onSubmit} className="card" style={{display:'grid', gap:12}}>
        {error && <div className="badge" role="alert">{error}</div>}
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn primary" disabled={loading}>{loading ? 'Please wait' : 'Login'}</button>
        <div>New here? <Link to="/register">Create account</Link></div>
      </form>
    </div>
  )
}
