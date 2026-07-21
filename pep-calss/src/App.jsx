import React, { useState } from "react";

function App() {
  const [name1, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");

  const [user, setUser] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    setUser({
      name: name1,
      email,
      number,
    });

    setName("");
    setEmail("");
    setNumber("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name1}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="number"
          value={number}
          placeholder="Enter your number"
          onChange={(e) => setNumber(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      {user && (
        <ul>
          <li>Name: {user.name}</li>
          <li>Email: {user.email}</li>
          <li>Number: {user.number}</li>
        </ul>
      )}
    </div>
  );
}

export default App;