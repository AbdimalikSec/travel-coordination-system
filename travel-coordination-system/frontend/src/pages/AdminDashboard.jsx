import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { useAuth } from "../auth/AuthContext";
import { createApi } from "../api/axios";
import { endpoints } from "../api/endpoints";

import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const { token } = useAuth();
  const api = createApi(token);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get(endpoints.dashboardStats).then(r => setStats(r.data)).catch(() => {});
    // eslint-disable-next-line
  }, []);

  if (!stats) {
    return (
      <div className="layout">
        <Sidebar />
        <div className="content">
          <Navbar />
          <div className="page">
            <div className="card">
              <h3 className="card-title">Loading dashboard…</h3>
              <p className="card-desc">Fetching statistics and charts.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const barData = {
    labels: stats.charts.popular.map(x => x.destinationName),
    datasets: [
      { label: "Participants", data: stats.charts.popular.map(x => x.participants) }
    ]
  };

  const lineData = {
    labels: stats.charts.dayLabels,
    datasets: [
      { label: "Trips per day", data: stats.charts.tripsPerDay }
    ]
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: "#e8eefc" } },
      title: { display: false }
    },
    scales: {
      x: { ticks: { color: "rgba(232,238,252,.75)" }, grid: { color: "rgba(255,255,255,.06)" } },
      y: { ticks: { color: "rgba(232,238,252,.75)" }, grid: { color: "rgba(255,255,255,.06)" } }
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <Navbar />

        <div className="page">
          <div className="page-header">
            <div>
              <h2 className="page-title">Admin Dashboard</h2>
              <p className="page-subtitle">Quick overview of users, trips, and destinations.</p>
            </div>
          </div>

          <div className="grid">
            <StatCard label="Total Users" value={stats.cards.totalUsers} />
            <StatCard label="Total Destinations" value={stats.cards.totalDestinations} />
            <StatCard label="Total Trips" value={stats.cards.totalTrips} />
            <StatCard label="Trips Today" value={stats.cards.tripsToday} />
          </div>

          <div className="grid2">
            <div className="card">
              <div className="card-head">
                <h3 className="card-title">Most Popular Destinations</h3>
                <span className="chip">Top 6</span>
              </div>
              <p className="card-desc">Destinations ranked by number of participants.</p>
              <div className="chart-box">
                <Bar data={barData} options={commonOptions} />
              </div>
            </div>

            <div className="card">
              <div className="card-head">
                <h3 className="card-title">Trips Over Time</h3>
                <span className="chip">Last 7 days</span>
              </div>
              <p className="card-desc">How many trips were created each day.</p>
              <div className="chart-box">
                <Line data={lineData} options={commonOptions} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
