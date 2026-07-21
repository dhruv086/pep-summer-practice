import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <nav
      style={{
        backgroundColor: isDarkMode ? '#222' : '#333',
        padding: '10px 20px',
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        color: 'white',
      }}
    >
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
      <Link to="/signup" style={{ color: 'white', textDecoration: 'none' }}>Signup</Link>
      <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link>
      <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>

      <button
        onClick={toggleTheme}
        style={{
          marginLeft: 'auto',
          padding: '6px 12px',
          borderRadius: '6px',
          border: 'none',
          cursor: 'pointer',
          backgroundColor: isDarkMode ? '#f5f5f5' : '#eee',
          color: isDarkMode ? '#222' : '#333',
        }}
      >
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  )
}

export default Navbar