import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginPage() {
  const [form, setForm] = useState({email: '', password: ''})
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const user = JSON.parse(localStorage.getItem('bitego_user'))
    if(user && user.email === form.email && user.password === form.password) {
      localStorage.setItem('bitego_loggedIn', 'true')
      navigate('/') // Login ayyaka Home ki
    } else {
      alert('Invalid Email or Password')
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
        </div>
        <div className="input-group">
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
        </div>
        <button type="submit" className="btn">Login</button>
      </form>
      <p className="link-text">Don't have account? <Link to="/register">Register</Link></p>
    </div>
  )
  
}
