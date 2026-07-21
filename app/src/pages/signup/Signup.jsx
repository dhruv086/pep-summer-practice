import React from 'react'

function Signup() {
  return (
    <div style={{ padding: '20px', marginTop: '20px' }}>
      <h2>Signup</h2>
      <form>
        <div style={{ marginBottom: '10px' }}>
          <label>Name: </label>
          <input type="text" placeholder="Enter your name" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label>
          <input type="email" placeholder="Enter your email" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password: </label>
          <input type="password" placeholder="Enter your password" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Confirm Password: </label>
          <input type="password" placeholder="Confirm your password" />
        </div>
        <button type="submit">Signup</button>
      </form>
    </div>
  )
}

export default Signup
