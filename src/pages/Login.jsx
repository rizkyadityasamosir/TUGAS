import React, { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Halo ${username}, kamu berhasil login!`);
  };

  return (
    <div>
      <h2>Halaman Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Masukkan username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
