import AdminSidebar from "../components/AdminSidebar";

function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <AdminSidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >
        <h1>Dashboard BlueShop</h1>

        <p>Selamat datang di Dashboard Admin.</p>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <Card title="Produk" value="0" />
          <Card title="Pesanan" value="0" />
          <Card title="Pelanggan" value="0" />
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div
      style={{
        width: "220px",
        background: "#1565C0",
        color: "white",
        padding: "25px",
        borderRadius: "10px",
      }}
    >
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

export default Dashboard;