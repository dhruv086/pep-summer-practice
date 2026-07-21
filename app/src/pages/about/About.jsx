import React from 'react'

function About({ courses }) {
  return (
    <div style={{ padding: '20px', marginTop: '20px' }}>
      <h2>About Us</h2>
      <p>Welcome to our online learning platform with {courses.length} amazing courses!</p>
      <h3>Our Courses Summary:</h3>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>{course.title} - ₹{course.price}</li>
        ))}
      </ul>
    </div>
  )
}

export default About