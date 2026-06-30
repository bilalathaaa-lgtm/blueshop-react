import { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";
import SalesChart from "../components/SalesChart";

function Dashboard() {
  const [data, setData] = useState({
    totalProduk: 0,
    totalPesanan: 0,
    totalPendapatan: 0,
    menunggu: 0,
    diproses: 0,
    dikirim: 0,
    selesai: 0,
    orders: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const result = await getDashboardData();
    setData(result);
  }

  return (
    <div
      style={{
        padding: "25px",
        background: "#f5f7fb",
        minHeight: "100vh",
      }}
    >
      <h1>Dashboard Admin</h1>

      <p>Selamat datang di BlueShop</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <Card
          title="📦 Total Produk"
          value={data.totalProduk}
          color="#1565C0"
        />

        <Card
          title="🛒 Total Pesanan"
          value={data.totalPesanan}
          color="#00897B"
        />

        <Card
          title="💰 Pendapatan"
          value={
            "Rp " +
            data.totalPendapatan.toLocaleString("id-ID")
          }
          color="#2E7D32"
        />

        <Card
          title="🟡 Menunggu"
          value={data.menunggu}
          color="#F9A825"
        />

        <Card
          title="🟣 Diproses"
          value={data.diproses}
          color="#8E24AA"
        />

        <Card
          title="🚚 Dikirim"
          value={data.dikirim}
          color="#1E88E5"
        />

        <Card
          title="✅ Selesai"
          value={data.selesai}
          color="#43A047"
        />
      </div>

      <SalesChart orders={data.orders} />
    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        borderRadius: "12px",
        padding: "25px",
        boxShadow: "0 5px 15px rgba(0,0,0,.12)",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: "30px",
        }}
      >
        {value}
      </h2>

      <p
        style={{
          marginTop: "12px",
          fontSize: "17px",
        }}
      >
        {title}
      </p>
    </div>
  );
}

export default Dashboard;