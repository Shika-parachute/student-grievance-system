import { useEffect, useState } from "react";
import axios from "axios";

// 🔥 Navbar component (simple inline)
function Navbar() {
  return (
    <div style={{
      background: "#007bff",
      padding: "10px",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>Grievance System</h3>

      <button onClick={() => {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }}>
        Logout
      </button>
    </div>
  );
}

function Dashboard() {
  const [data, setData] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });

  const token = localStorage.getItem("token");

  // 🔒 protect route
  if (!token) {
    window.location.href = "/login";
  }

  const BASE = "http://localhost:5000/api/grievances";

  // 📥 fetch
  const fetchData = async () => {
    const res = await axios.get(BASE, {
      headers: { Authorization: token }
    });
    setData(res.data);
  };

  // ➕ add
  const handleAdd = async () => {
    if (!form.title || !form.description) {
      return alert("Fill all fields");
    }

    await axios.post(BASE, form, {
      headers: { Authorization: token }
    });

    setForm({ title: "", description: "" });
    fetchData();
  };

  // ❌ delete
  const handleDelete = async (id) => {
    await axios.delete(`${BASE}/${id}`, {
      headers: { Authorization: token }
    });
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Dashboard</h2>

        {/* ➕ Form */}
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            placeholder="Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />

          <input
            placeholder="Description"
            value={form.description}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />

          <button onClick={handleAdd}>Add</button>
        </div>

        <hr />

        {/* 📋 List */}
        {data.length === 0 ? (
          <p>No grievances yet</p>
        ) : (
          data.map(item => (
            <div key={item._id} style={{
              background: "#f1f1f1",
              padding: "10px",
              marginTop: "10px",
              borderRadius: "5px"
            }}>
              <h4>{item.title}</h4>
              <p>{item.description}</p>

              <button onClick={() => handleDelete(item._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default Dashboard;