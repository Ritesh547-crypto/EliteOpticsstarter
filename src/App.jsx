import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import ProductList from './pages/ProductList'
import AdminProducts from './pages/AdminProducts'
import Cart from './pages/Cart'

function Nav() {
  const { user, signOutUser, isAdmin } = useAuth()
  return (
    <nav className="nav">
      <Link to="/"><strong>EliteOptics</strong></Link>
      <Link to="/products">Products</Link>
      {isAdmin && <Link to="/admin/products">Admin</Link>}
      <div className="spacer" />
      <Link to="/cart">Cart</Link>
      {!user && <Link to="/login" className="btn">Login</Link>}
      {user && <button className="btn" onClick={signOutUser}>Logout</button>}
    </nav>
  )
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="container">Loading...</div>
  return user ? children : <Navigate to="/login" replace />
}

function AdminRoute({ children }) {
  const { loading, isAdmin } = useAuth()
  if (loading) return <div className="container">Loading...</div>
  return isAdmin ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={
            <ProtectedRoute><Cart /></ProtectedRoute>
          } />
          <Route path="/admin/products" element={
            <AdminRoute><AdminProducts /></AdminRoute>
          } />
          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </div>
    </AuthProvider>
  )
}
