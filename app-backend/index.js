const express = require('express');

const students = [
    { id : 1, name: 'John Doe', age: 20, city: 'New York' },
    { id : 2, name: 'Jane Smith', age: 22, city: 'Los Angeles' },
    { id : 3, name: 'Bob Johnson', age: 21, city: 'Chicago' }
];

const app = express();

app.get('/', (req, res) => {
  res.send('response from express server');
});

app.get('/students', (req, res) => {
  res.send(students);
});

app.get('/students/:id',(req,res)=>{
  const studentId = Number(req.params.id);
  const student = students.find(s => s.id === studentId);
  res.status(201);
  res.json(student);
})

app.get('/students/:id/:name',(req,res)=>{
  const studentId = Number(req.params.id);
  const studentName = req.params.name;
    const student = students.find(s => s.id === studentId && s.name === studentName);
    res.status(201);
    res.json(student);
})











app.listen(3000, () => {
  console.log('Server is running on port 3000');
});