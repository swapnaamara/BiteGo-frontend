import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const handleLogout = () => {
    localStorage.removeItem('bitego_loggedIn')
    navigate('/login')
  }
  return (
    <nav style={{padding: '15px', background: '#ff6b35', color: 'white', display: 'flex', justifyContent: 'space-between'}}>
      <h2>BiteGo</h2>
      <button onClick={handleLogout} style={{background: 'white', color: '#ff6b35', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer'}}>Logout</button>
    </nav>
  )
}