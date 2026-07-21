import express from "express";
import fs from "fs";
const app = express();

import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 3000;  
const app= express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('response from express server');
});

app.get('/signup', (req, res) => {
    const response = fs.readFileSync('data.json', 'utf-8');
    const users = JSON.parse(response);

    const { name, email, password } = req.query;

    if(!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email and password are required' });
    }
    const existingUser = users.find(user => user.email === email);
    if(existingUser) {
        return res.status(409).json({ message: 'User already exists' });
    }

    const newUser = { name, email, password };
    users.push(newUser);
    fs.writeFileSync('data.json', JSON.stringify(users, null, 2));
    res.status(201).json({ message: 'User created successfully' });

})


app.get('/login', (req, res) => {
    const response = fs.readFileSync('data.json', 'utf-8');
    const users = JSON.parse(response);
    const { email, password } = req.query;

    if(!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    const userExists = users.find(user => user.email === email && user.password === password);
    if(userExists)
      {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
      
      return res.status(200).json({ message: 'Login successful' });
})

app.get("/courses",req,res)=>{
  const response = fs.readFileSync('courses.json', 'utf-8');
  const courses = JSON.parse(response);
  res.json(courses);
}






app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
