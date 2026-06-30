import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <div
      style={{
        width: "240px",
        background: "#1565C0",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h2>BlueShop Admin</h2>

      <hr />

      <p>
        <Link to="/dashboard" style={link}>
          📊 Dashboard
        </Link>
      </p>

      <p>
        <Link to="/admin/products" style={link}>
          📦 Produk
        </Link>
      </p>

      <p>
        <Link to="/admin/add-product" style={link}>
          ➕ Tambah Produk
        </Link>
      </p>

      <p>
        <Link to="/" style={link}>
          🏠 Kembali ke Website
        </Link>
      </p>
    </div>
  );
}

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
};

export default AdminSidebar;