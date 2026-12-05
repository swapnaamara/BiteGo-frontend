import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function HomePage() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('bitego_user'))
  const [savedAmount, setSavedAmount] = useState(67)

  const handleLogout = () => {
    localStorage.removeItem('bitego_loggedIn')
    navigate('/login')
  }

  const restaurants = [ 
    {
      id: 1,
      name: "Biryani Zone",
      img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600",
      originalPrice: 250,
      discountPrice: 180,
      distance: "1.2 km",
      rating: 4.5
    },
    
    {
      id: 2,
      name: "Pizza Surplus",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
      originalPrice: 400,
      discountPrice: 299,
      distance: "2.5 km", 
      rating: 4.2
    },
    {
      id: 3,
      name: "South Indian Tiffins",
      img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600",
      originalPrice: 120,
      discountPrice: 79,
      distance: "0.8 km",
      rating: 4.7
    },
    {
      id: 4,
      name: "Butter Chicken House",
      img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c85cd?w=600",
      originalPrice: 320,
      discountPrice: 220,
      distance: "1.5 km",
      rating: 4.6
    },
    {
      id: 5,
      name: "Burger King Deals",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
      originalPrice: 280,
      discountPrice: 199,
      distance: "3.0 km",
      rating: 4.3
    },
    {
      id: 6,
      name: "Cake & Bakery Surplus",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
      originalPrice: 450,
      discountPrice: 320,
      distance: "2.1 km",
      rating: 4.8
    },
    {
      id: 7,
      name: "Chinese Wok",
      img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600",
      originalPrice: 300,
      discountPrice: 210,
      distance: "1.8 km",
      rating: 4.4
    },
    {
      id: 8,
      name: "Healthy Salad Bar",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
      originalPrice: 180,
      discountPrice: 120,
      distance: "0.9 km",
      rating: 4.5
    },
    {
      id: 9,
      name: "Paratha Point",
      img: "https://images.unsplash.com/photo-1626132647523-66f4f9ad7f5c?w=600",
      originalPrice: 150,
      discountPrice: 99,
      distance: "1.1 km",
      rating: 4.6
    },
    {
      id: 10,
      name: "Ice Cream Delight",
      img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600",
      originalPrice: 200,
      discountPrice: 140,
      distance: "2.8 km",
      rating: 4.7
    },
    {
      id: 11,
      name: "Pasta Corner",
      img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600",
      originalPrice: 350,
      discountPrice: 249,
      distance: "1.7 km",
      rating: 4.4
    },
    {
      id: 12,
      name: "Samosa & Snacks",
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600",
      originalPrice: 100,
      discountPrice: 59,
      distance: "0.6 km",
      rating: 4.9
    }
  ]
  
  

  const handleOrder = (savings) => {
    setSavedAmount(savedAmount + savings)
    alert(`Order Placed! You saved ₹${savings} 🎉`)
  }

  return (
    <div className="home-page">
      {/* Single Navbar */}
      <nav className="navbar">
        <h1 className="logo">BiteGo 🍽️</h1>
        <div className="nav-right">
          <span>Hi, {user?.name || 'User'}</span>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </nav>

      {/* Savings Card */}
      <div className="savings-card">
        <h2>You Saved ₹{savedAmount} Today! 🎉</h2>
        <p>By rescuing surplus food from restaurants</p>
      </div>

      {/* Restaurant Section */}
      <div className="container">
        <h2 className="section-heading">Nearby Surplus Deals</h2>
        <div className="restaurant-grid">
          {restaurants.map((res) => (
            <div key={res.id} className="restaurant-card">
              <img src={res.img} alt={res.name} />
              <div className="card-content">
                <div className="card-header">
                  <h3>{res.name}</h3>
                  <span className="rating">⭐ {res.rating}</span>
                </div>
                <p className="distance">📍 {res.distance}</p>
                
                <div className="price-box">
                  <span className="price-old">₹{res.originalPrice}</span>
                  <span className="price-new">₹{res.discountPrice}</span>
                </div>
                <p className="save-text">Save ₹{res.originalPrice - res.discountPrice}</p>
                
                <button 
                  onClick={() => handleOrder(res.originalPrice - res.discountPrice)} 
                  className="btn-order"
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
