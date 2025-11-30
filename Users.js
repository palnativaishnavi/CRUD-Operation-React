import React, { useEffect, useState } from "react";
import axios from "axios";
import "./styles.css";

const API = "http://localhost:5000/users";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAdd = async () => {
    if (!form.name || !form.email) return alert("Enter all fields");

    await axios.post(API, form);
    fetchUsers();
    setForm({ name: "", email: "" });
  };

 const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this user?");
  if (!confirmDelete) return;

  await axios.delete(`${API}/${id}`);
  fetchUsers();
};

  const handleUpdate = async () => {
    await axios.put(`${API}/${editingId}`, form);
    fetchUsers();
    setForm({ name: "", email: "" });
    setEditingId(null);
  };

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email });
    setEditingId(user.id);
  };

  return (
    <div className="crud-container">
      <h2 className="crud-title">React CRUD Application</h2>

      <div className="crud-card">
        <h3 className="crud-subtitle">
          {editingId ? "Update User" : "Add New User"}
        </h3>

        <input
          className="crud-input"
          type="text"
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="crud-input"
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        {editingId ? (
          <button className="crud-btn update-btn" onClick={handleUpdate}>
            Update User
          </button>
        ) : (
          <button className="crud-btn add-btn" onClick={handleAdd}>
            Add User
          </button>
        )}
      </div>

      <h3 className="list-title">Users List</h3>

      <div className="users-list">
        {users.map((u) => (
          <div key={u.id} className="user-card">
            <div>
              <p className="user-name">{u.name}</p>
              <p className="user-email">{u.email}</p>
            </div>

            <div>
              <button className="edit-btn" onClick={() => handleEdit(u)}>
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(u.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
