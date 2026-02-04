import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/AuthContext";
import { createApi } from "../api/axios";
import { endpoints } from "../api/endpoints";

export default function AdminDestinations() {
  const { token } = useAuth();
  const api = createApi(token);

  const [list, setList] = useState([]);
  const [form, setForm] = useState({ name: "", country: "", description: "" });
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await api.get(endpoints.destinations);
    setList(res.data);
  }

  useEffect(() => {
    load().catch(() => {});
  }, []);

  async function create(e) {
    e.preventDefault();
    setMsg("");
    try {
      await api.post(endpoints.destinations, form);
      setForm({ name: "", country: "", description: "" });
      await load();
      setMsg("Created ✅");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    }
  }

  async function remove(id) {
    try {
      await api.delete(`${endpoints.destinations}/${id}`);
      await load();
    } catch (_) {}
  }

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Navbar />

        <div className="page">
          <div className="page-header">
            <div>
              <h2 className="page-title">Admin · Destinations</h2>
              <p className="page-subtitle">
                Create and manage travel destinations.
              </p>
            </div>
          </div>

          {msg && (
            <div
              className={`alert${msg.toLowerCase().includes("fail") ? " error" : ""}`}
            >
              {msg}
            </div>
          )}

          <div className="stack">
            <div className="card">
              <div className="card-head">
                <h3 className="card-title">Add destination</h3>
              </div>

              <form onSubmit={create} className="row-3">
                <div className="field">
                  <div className="label">Name</div>
                  <input
                    placeholder="Oslo"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    pattern=".*[A-Za-zÀ-ÖØ-öø-ÿ].*"
                    title="Must contain letters"
                  />
                </div>

                <div className="field">
                  <div className="label">Country</div>
                  <input
                    placeholder="Norway"
                    value={form.country}
                    onChange={(e) =>
                      setForm({ ...form, country: e.target.value })
                    }
                    required
                    pattern=".*[A-Za-zÀ-ÖØ-öø-ÿ].*"
                    title="Must contain letters"
                  />
                </div>

                <div className="field">
                  <div className="label">Description</div>
                  <input
                    placeholder="Short note about the destination"
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                </div>

                <button className="btn primary">Add</button>
              </form>
            </div>

            <div className="card">
              <div className="card-head">
                <h3 className="card-title">All destinations</h3>
                <span className="chip">{list.length}</span>
              </div>

              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Country</th>
                      <th>Description</th>
                      <th style={{ textAlign: "right" }}>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {list.map((d) => (
                      <tr key={d._id}>
                        <td style={{ fontWeight: 850 }}>{d.name}</td>
                        <td>{d.country}</td>
                        <td style={{ color: "rgba(232,238,252,.75)" }}>
                          {d.description}
                        </td>
                        <td>
                          <div className="actions">
                            <button
                              className="btn danger"
                              onClick={() => remove(d._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {list.length === 0 && (
                      <tr>
                        <td
                          colSpan="4"
                          style={{ color: "rgba(232,238,252,.7)" }}
                        >
                          No destinations yet.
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
    </div>
  );
}
