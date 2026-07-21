import React from 'react'

function Dashboard({ courses }) {
  return (
    <div style={{ padding: '20px', marginTop: '20px' }}>
      <h2>Available Courses</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {courses.map((course) => (
          <div key={course.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px' }}>
            <img src={course.image} alt={course.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '5px' }} />
            <h3>{course.title}</h3>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Level:</strong> {course.level}</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: 'green' }}>₹{course.price}</p>
            <button style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard