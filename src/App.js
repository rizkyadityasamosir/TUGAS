import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchUsers() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", { signal });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
    return () => controller.abort();
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📋 Daftar Pengguna</h1>

      {loading && <p style={styles.loading}>⏳ Sedang memuat data...</p>}
      {error && <p style={styles.error}>⚠️ Error: {error}</p>}

      {!loading && !error && (
        <>
          <ul style={styles.list}>
            {users.map((u) => (
              <li
                key={u.id}
                style={{
                  ...styles.listItem,
                  background:
                    selected?.id === u.id ? "#e6f7ff" : "#fff",
                  boxShadow:
                    selected?.id === u.id
                      ? "0 0 8px rgba(0, 150, 255, 0.4)"
                      : "0 1px 3px rgba(0,0,0,0.1)",
                }}
                onClick={() => setSelected(u)}
              >
                <strong>{u.name}</strong>
                <p style={styles.email}>{u.email}</p>
              </li>
            ))}
          </ul>

          {selected && (
            <div style={styles.detail}>
              <h2 style={{ marginBottom: 8 }}>👤 Detail Pengguna</h2>
              <p><strong>Nama:</strong> {selected.name}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Username:</strong> {selected.username}</p>
              <p><strong>Telepon:</strong> {selected.phone}</p>
              <p><strong>Website:</strong> {selected.website}</p>
              <button style={styles.btn} onClick={() => setSelected(null)}>Tutup</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "system-ui, sans-serif",
    padding: "32px 20px",
    maxWidth: 800,
    margin: "0 auto",
    background: "#f5f8fa",
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    color: "#0078d4",
    marginBottom: 24,
  },
  loading: {
    textAlign: "center",
    color: "#555",
  },
  error: {
    textAlign: "center",
    color: "red",
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "12px",
    padding: 0,
    listStyle: "none",
  },
  listItem: {
    padding: "14px 16px",
    borderRadius: 8,
    border: "1px solid #ddd",
    transition: "all 0.2s ease",
    cursor: "pointer",
  },
  email: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
  detail: {
    marginTop: 24,
    padding: 16,
    border: "1px solid #0078d4",
    borderRadius: 10,
    background: "#eaf5ff",
  },
  btn: {
    marginTop: 10,
    padding: "8px 14px",
    border: "none",
    borderRadius: 6,
    background: "#0078d4",
    color: "white",
    cursor: "pointer",
    transition: "background 0.2s",
  },
};

export default App;
