import React, { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // useEffect akan dijalankan setiap kali komponen dirender ulang
  useEffect(() => {
    console.log("Komponen dirender! Nilai count:", count);
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h2>Contoh useEffect Sederhana</h2>
      <p>Nilai Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
    </div>
  );
}

export default App;
