import { Link, Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: "250px",
          background: "#1565C0",
          color: "white",
          padding: "20px",
        }}
      >
        <h2>BlueShop Admin</h2>

        <hr />

        <p>
          <Link to="/admin" style={link}>
            Dashboard
          </Link>
        </p>

        <p>
          <Link to="/admin/products" style={link}>
            Produk
          </Link>
        </p>

        <p>
          <Link to="/admin/add-product" style={link}>
            Tambah Produk
          </Link>
        </p>
      </aside>

      <main style={{ flex: 1, padding: "30px" }}>
        <Outlet />
      </main>
    </div>
  );
}

const link = {
  color: "white",
  textDecoration: "none",
};

export default AdminLayout;