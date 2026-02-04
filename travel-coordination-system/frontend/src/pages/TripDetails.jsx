import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/AuthContext";
import { createApi } from "../api/axios";
import { endpoints } from "../api/endpoints";

export default function TripDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const api = createApi(token);

  const [data, setData] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await api.get(`${endpoints.trips}/${id}`);
    setData(res.data);
  }

  useEffect(() => {
    load().catch(() => {});
    // eslint-disable-next-line
  }, [id]);

  async function join() {
    setMsg("");
    setLoading(true);
    try {
      await api.post(`${endpoints.trips}/${id}/join`);
      await load();
      setMsg("You joined this trip ✅");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed to join");
    } finally {
      setLoading(false);
    }
  }

  if (!data) {
    return (
      <div className="layout">
        <Sidebar />
        <div className="content">
          <Navbar />
          <div className="page">
            <div className="card">
              <h3 className="card-title">Loading...</h3>
              <p className="card-desc">Fetching trip details.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const trip = data.trip;

  // ✅ FRONTEND DEFENSIVE FILTER: remove deleted users + admins
  const validParticipants = (data.participants || []).filter(
    p => p?.userId && p.userId?.name && p.userId?.role !== "admin"
  );

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Navbar />

        <div className="page">
          <div className="page-header">
            <div>
              <h2 className="page-title">{trip.destinationId?.name}</h2>
              <p className="page-subtitle">
                {trip.destinationId?.country} · {String(trip.date).slice(0, 10)}
              </p>
            </div>
          </div>

          {msg && (
            <div className={`alert${msg.toLowerCase().includes("fail") ? " error" : ""}`}>
              {msg}
            </div>
          )}

          <div className="grid2">
            <div className="card">
              <div className="card-head">
                <h3 className="card-title">Join this trip</h3>
              </div>
              <p className="card-desc">Participate and travel together with others.</p>

              <button className="btn primary full" onClick={join} disabled={loading}>
                {loading ? "Joining..." : "Join Trip"}
              </button>
            </div>

            <div className="card">
              <div className="card-head">
                <h3 className="card-title">Participants</h3>
                <span className="chip">{validParticipants.length}</span>
              </div>

              <div className="table-wrap">
                <table className="table" style={{ minWidth: 0 }}>
                  <thead>
                    <tr>
                      <th>Name</th>
                    </tr>
                  </thead>

                  <tbody>
                    {validParticipants.map(p => (
                      <tr key={p._id}>
                        <td style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                          <span style={{ fontWeight: 850 }}>{p.userId.name}</span>

                          {p.userId.phone ? (
                            <a
                              className="muted"
                              href={`tel:${p.userId.phone}`}
                              style={{ fontSize: 13 }}
                            >
                              📞 {p.userId.phone}
                            </a>
                          ) : (
                            <span className="muted" style={{ fontSize: 13 }}>
                              No phone provided
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}

                    {validParticipants.length === 0 && (
                      <tr>
                        <td style={{ color: "rgba(232,238,252,.75)" }}>
                          No participants yet.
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
