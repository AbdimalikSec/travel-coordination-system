import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/AuthContext";
import { createApi } from "../api/axios";
import { endpoints } from "../api/endpoints";

export default function AdminUsers() {
  const { token } = useAuth();
  const api = createApi(token);
  const [users, setUsers] = useState([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await api.get(endpoints.users);
    setUsers(res.data);
  }

  useEffect(() => { load().catch(() => {}); }, []);

  async function setRole(id, role) {
    setMsg("");
    try {
      await api.put(`${endpoints.users}/${id}/role`, { role });
      await load();
      setMsg("Role updated ✅");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    }
  }

  async function remove(id) {
    setMsg("");
    try {
      await api.delete(`${endpoints.users}/${id}`);
      await load();
      setMsg("User deleted ✅");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    }
  }

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Navbar />

        <div className="page">
          <div className="page-header">
            <div>
              <h2 className="page-title">Admin · Users</h2>
              <p className="page-subtitle">Manage user roles and remove users.</p>
            </div>
          </div>

          {msg && <div className={`alert${msg.toLowerCase().includes("fail") ? " error" : ""}`}>{msg}</div>}

          <div className="card" style={{ marginTop: 14 }}>
            <div className="card-head">
              <h3 className="card-title">All users</h3>
              <span className="chip">{users.length}</span>
            </div>

            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td style={{ fontWeight: 850 }}>{u.name}</td>
                      <td style={{ color: "rgba(232,238,252,.8)" }}>{u.email}</td>
                      <td><span className="chip">{u.role}</span></td>
                      <td>
                        <div className="actions">
                          <button
                            className="btn"
                            onClick={() => setRole(u._id, u.role === "admin" ? "user" : "admin")}
                          >
                            Toggle Role
                          </button>
                          <button className="btn danger" onClick={() => remove(u._id)}>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {users.length === 0 && (
                    <tr>
                      <td colSpan="4" style={{ color: "rgba(232,238,252,.7)" }}>
                        No users found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
