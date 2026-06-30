```jsx
import { useEffect, useState } from "react";

import AdminSidebar from "../components/AdminSidebar";

import { getProducts } from "../services/productService";
import { getOrders } from "../services/orderService";

function Dashboard() {

  const [totalProduk, setTotalProduk] = useState(0);

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {

    try {

      const produk = await getProducts();

      const pesanan = await getOrders();

      setTotalProduk(produk.length);

      setOrders(pesanan);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  }

  const totalPesanan = orders.length;

  const totalPendapatan = orders.reduce(
    (total, item) => total + (item.total || 0),
    0
  );

  const pending = orders.filter(
    (item) => item.status === "Menunggu Pembayaran"
  ).length;

  const diproses = orders.filter(
    (item) => item.status === "Diproses"
  ).length;

  const dikirim = orders.filter(
    (item) => item.status === "Dikirim"
  ).length;

  const selesai = orders.filter(
    (item) => item.status === "Selesai"
  ).length;

  if (loading) {
    return (
      <div
        style={{
          padding: "60px",
          textAlign: "center",
          fontSize: "22px",
        }}
      >
        Memuat Dashboard...
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
      }}
    >
      <AdminSidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
          background: "#f4f6f9",
          minHeight: "100vh",
        }}
      >

        <h1>Dashboard Admin</h1>

        <p>
          Selamat datang di BlueShop.
        </p>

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
            title="📦 Produk"
            value={totalProduk}
            color="#1565C0"
          />

          <Card
            title="🛒 Pesanan"
            value={totalPesanan}
            color="#2E7D32"
          />

          <Card
            title="💰 Penjualan"
            value={
              "Rp " +
              totalPendapatan.toLocaleString("id-ID")
            }
            color="#EF6C00"
          />

          <Card
            title="⏳ Pending"
            value={pending}
            color="#F9A825"
          />

          <Card
            title="⚙ Diproses"
            value={diproses}
            color="#5E35B1"
          />

          <Card
            title="🚚 Dikirim"
            value={dikirim}
            color="#00897B"
          />

          <Card
            title="✅ Selesai"
            value={selesai}
            color="#43A047"
          />
```
```jsx
        </div>

        <div
          style={{
            marginTop: "50px",
            background: "white",
            borderRadius: "12px",
            padding: "25px",
            boxShadow: "0 2px 8px rgba(0,0,0,.08)",
          }}
        >
          <h2>Pesanan Terbaru</h2>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#1565C0",
                  color: "white",
                }}
              >
                <th style={th}>Nama</th>
                <th style={th}>Kurir</th>
                <th style={th}>Total</th>
                <th style={th}>Status</th>
              </tr>
            </thead>

            <tbody>

              {orders.length === 0 ? (

                <tr>
                  <td
                    colSpan="4"
                    style={{
                      textAlign: "center",
                      padding: "30px",
                    }}
                  >
                    Belum ada pesanan.
                  </td>
                </tr>

              ) : (

                orders.slice(0, 5).map((item) => (

                  <tr key={item.id}>

                    <td style={td}>
                      {item.nama}
                    </td>

                    <td style={td}>
                      {item.kurir}
                    </td>

                    <td style={td}>
                      Rp{" "}
                      {Number(item.total).toLocaleString(
                        "id-ID"
                      )}
                    </td>

                    <td style={td}>
                      {item.status}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

function Card({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background: color,
        color: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,.12)",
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
          marginTop: "10px",
          fontSize: "18px",
        }}
      >
        {title}
      </p>
    </div>
  );
}

const th = {
  padding: "15px",
};

const td = {
  padding: "15px",
  textAlign: "center",
  borderBottom: "1px solid #eee",
};

export default Dashboard;
```
