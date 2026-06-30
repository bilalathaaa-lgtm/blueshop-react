import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Swal from "sweetalert2";

import { getOrder } from "../services/orderService";

function OrderDetail() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, []);

  async function loadOrder() {
    try {
      const data = await getOrder(id);
      setOrder(data);
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Pesanan tidak ditemukan.",
      });
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
          fontSize: "22px",
        }}
      >
        Memuat Detail Pesanan...
      </div>
    );
  }

  if (!order) {
    return (
      <div
        style={{
          textAlign: "center",
          marginTop: "80px",
        }}
      >
        <h2>Pesanan tidak ditemukan.</h2>

        <Link
          to="/"
          style={{
            color: "#1565C0",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Kembali ke Home
        </Link>
      </div>
    );
  }

  const tanggal = order.createdAt?.seconds
    ? new Date(order.createdAt.seconds * 1000).toLocaleString("id-ID")
    : "-";

  const items = order.items || [];

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        background: "#fff",
        borderRadius: "12px",
        padding: "30px",
        boxShadow: "0 3px 10px rgba(0,0,0,.1)",
      }}
    >
      <h1>Detail Pesanan</h1>

      <hr />

      <h2>Data Pembeli</h2>

      <p>
        <b>Nama :</b> {order.nama}
      </p>

      <p>
        <b>No HP :</b> {order.telepon}
      </p>

      <p>
        <b>Alamat :</b> {order.alamat}
      </p>

      <p>
        <b>Kelurahan :</b> {order.kelurahan}
      </p>

      <p>
        <b>Kecamatan :</b> {order.kecamatan}
      </p>

      <p>
        <b>Kabupaten :</b> {order.kabupaten}
      </p>

      <p>
        <b>Provinsi :</b> {order.provinsi}
      </p>

      <p>
        <b>Kode Pos :</b> {order.kodePos}
      </p>

      <hr />

      <h2>Pengiriman</h2>

      <p>
        <b>Kurir :</b> {order.kurir}
      </p>

      <p>
        <b>Layanan :</b> {order.layanan}
      </p>

      <p>
        <b>Estimasi :</b> {order.estimasi}
      </p>

      <p>
        <b>Status :</b> {order.status}
      </p>

      <p>
        <b>Tanggal :</b> {tanggal}
      </p>

      <hr />

      <h2>Produk</h2>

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
            <th style={th}>Produk</th>
            <th style={th}>Qty</th>
            <th style={th}>Harga</th>
            <th style={th}>Subtotal</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td style={td}>{item.nama}</td>

              <td style={td}>{item.qty}</td>

              <td style={td}>
                Rp {Number(item.harga).toLocaleString("id-ID")}
              </td>

              <td style={td}>
                Rp {(item.qty * item.harga).toLocaleString("id-ID")}
              </td>
            </tr>
          ))}
                  </tbody>
      </table>

      <hr />

      <h2
        style={{
          textAlign: "right",
          color: "#1565C0",
        }}
      >
        Total :
        Rp {Number(order.total || 0).toLocaleString("id-ID")}
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "30px",
        }}
      >
        <Link
          to="/"
          style={{
            padding: "12px 20px",
            background: "#1565C0",
            color: "white",
            textDecoration: "none",
            borderRadius: "8px",
          }}
        >
          Kembali ke Home
        </Link>

        <Link
          to="/products"
          style={{
            padding: "12px 20px",
            background: "#2E7D32",
            color: "white",
            textDecoration: "none",
            borderRadius: "8px",
          }}
        >
          Belanja Lagi
        </Link>
      </div>
    </div>
  );
}

const th = {
  padding: "15px",
  textAlign: "center",
};

const td = {
  padding: "15px",
  textAlign: "center",
  borderBottom: "1px solid #eee",
};

export default OrderDetail;