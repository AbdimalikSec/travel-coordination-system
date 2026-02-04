import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/AuthContext";
import { createApi } from "../api/axios";
import { endpoints } from "../api/endpoints";

export default function Trips() {
  const { token, user } = useAuth();
  const api = createApi(token);

  const [destinations, setDestinations] = useState([]);
  const [trips, setTrips] = useState([]);
  const [destinationId, setDestinationId] = useState("");
  const [date, setDate] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  async function load() {
    const [d, t] = await Promise.all([
      api.get(endpoints.destinations),
      api.get(endpoints.trips)
    ]);
    setDestinations(d.data);
    setTrips(t.data);
  }

  useEffect(() => {
    load().catch(() => {});
    // eslint-disable-next-line
  }, []);

  async function createTrip(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      await api.post(endpoints.trips, { destinationId, date });
      setDestinationId("");
      setDate("");
      await load();
      setMsg("Trip created ✅");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  }

  function canDeleteTrip(t) {
    const creatorId = t?.createdBy?._id || t?.createdBy; // supports populated or raw id
    const userId = user?.id || user?._id; // depends how your AuthContext stores it
    if (!userId) return false;

    return user?.role === "admin" || String(creatorId) === String(userId);
  }

  async function deleteTrip(tripId) {
    setMsg("");
    const ok = window.confirm("Delete this trip? This cannot be undone.");
    if (!ok) return;

    setDeletingId(tripId);
    try {
      await api.delete(`${endpoints.trips}/${tripId}`);
      await load();
      setMsg("Trip deleted ✅");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Failed to delete");
    } finally {
      setDeletingId("");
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
              <h2 className="page-title">Trips</h2>
              <p className="page-subtitle">Create a trip and browse existing ones.</p>
            </div>
          </div>

          <div className="card">
            <div className="card-head">
              <h3 className="card-title">Create trip</h3>
            </div>

            {msg && (
              <div className={`alert${msg.toLowerCase().includes("fail") ? " error" : ""}`}>
                {msg}
              </div>
            )}

            <form onSubmit={createTrip} className="row">
              <div className="field">
                <div className="label">Destination</div>
                <select value={destinationId} onChange={e => setDestinationId(e.target.value)} required>
                  <option value="">Select destination</option>
                  {destinations.map(d => (
                    <option key={d._id} value={d._id}>
                      {d.name} ({d.country})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <div className="label">Date</div>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
              </div>

              <button className="btn primary" disabled={loading}>
                {loading ? "Creating..." : "Create"}
              </button>
            </form>
          </div>

          {trips.length === 0 ? (
            <div className="card" style={{ marginTop: 14 }}>
              <h3 className="card-title">No trips found</h3>
              <p className="card-desc">Create the first trip using the form above.</p>
            </div>
          ) : (
            <div className="grid">
              {trips.map(t => {
                const allowDelete = canDeleteTrip(t);

                return (
                  <div className="card" key={t._id}>
                    <div className="card-head">
                      <h3 className="card-title">{t.destinationId?.name}</h3>
                      {allowDelete && (
                        <span className="chip">
                          {user?.role === "admin" ? "Admin" : "Owner"}
                        </span>
                      )}
                    </div>

                    <p className="muted">{t.destinationId?.country}</p>
                    <p className="muted">Date: {String(t.date).slice(0, 10)}</p>

                    <a className="btn full" href={`/trips/${t._id}`}>
                      Details
                    </a>

                    {allowDelete && (
                      <button
                        className="btn danger full"
                        onClick={() => deleteTrip(t._id)}
                        disabled={deletingId === t._id}
                        style={{ marginTop: 10 }}
                      >
                        {deletingId === t._id ? "Deleting..." : "Delete Trip"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
