import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function RegisterPage() {
  const [form, setForm] = useState({name: '', email: '', password: ''})
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('bitego_user', JSON.stringify(form))
    localStorage.setItem('bitego_loggedIn', 'true')
    navigate('/') // Register ayyaka Home ki
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <h2>Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input 
              type="text" 
              placeholder="Name" 
              value={form.name} 
              onChange={e => setForm({...form, name: e.target.value})} 
              required 
            />
          </div>
          <div className="input-group">
            <input 
              type="email" 
              placeholder="Email" 
              value={form.email} 
              onChange={e => setForm({...form, email: e.target.value})} 
              required 
            />
          </div>
          <div className="input-group">
            <input 
              type="password" 
              placeholder="Password" 
              value={form.password} 
              onChange={e => setForm({...form, password: e.target.value})} 
              required 
            />
          </div>
          <button type="submit" className="btn">Register</button> {/* type="submit" important */}
        </form>
        <p className="link-text">Already have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}