import React from 'react'

function Login() {
  return (
    <div style={{ padding: '20px', marginTop: '20px' }}>
      <h2>Login</h2>
      <form>
        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label>
          <input type="email" placeholder="Enter your email" />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password: </label>
          <input type="password" placeholder="Enter your password" />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login