import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../auth/AuthContext";
import { createApi } from "../api/axios";
import { endpoints } from "../api/endpoints";

export default function UserHome() {
  const { token } = useAuth();
  const api = createApi(token);

  const [trips, setTrips] = useState([]);

  useEffect(() => {
    api.get(endpoints.trips).then(r => setTrips(r.data)).catch(() => {});
    // eslint-disable-next-line
  }, []);

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Navbar />

        <div className="page">
          <div className="page-header">
            <div>
              <h2 className="page-title">Explore Trips</h2>
              <p className="page-subtitle">See upcoming trips and join the ones you like.</p>
            </div>
          </div>

          {trips.length === 0 ? (
            <div className="card">
              <div className="card-head">
                <h3 className="card-title">No trips yet</h3>
              </div>
              <p className="card-desc">When an admin creates trips, they will appear here.</p>
            </div>
          ) : (
            <div className="grid">
              {trips.map(t => (
                <div className="card" key={t._id}>
                  <div className="card-head">
                    <h3 className="card-title">{t.destinationId?.name}</h3>
                  </div>

                  <div className="kpi">
                    <div className="kpi-title">Country</div>
                    <div className="kpi-value" style={{ fontSize: 18 }}>{t.destinationId?.country}</div>
                  </div>

                  <p className="muted" style={{ marginTop: 10 }}>
                    Date: {String(t.date).slice(0, 10)}
                  </p>

                  <a className="btn primary full" href={`/trips/${t._id}`}>
                    View trip
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
