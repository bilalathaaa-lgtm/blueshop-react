import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

import {
  getProducts,
  deleteProduct,
} from "../services/productService";

function ProductList() {
  const [products, setProducts] = useState([]);

  async function loadProducts() {
    const data = await getProducts();
    setProducts(data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Hapus Produk?",
      text: "Produk akan dihapus permanen.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ya",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    await deleteProduct(id);

    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Produk berhasil dihapus.",
    });

    loadProducts();
  };

  return (
    <div
      style={{
        maxWidth: "1300px",
        margin: "40px auto",
        padding: "30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >
        <h1>Manajemen Produk</h1>

        <Link to="/admin/add-product">
          <button style={btnTambah}>
            + Tambah Produk
          </button>
        </Link>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
          boxShadow: "0 3px 10px rgba(0,0,0,.1)",
        }}
      >
        <thead
          style={{
            background: "#1565C0",
            color: "#fff",
          }}
        >
          <tr>
            <th style={th}>Foto</th>
            <th style={th}>Nama</th>
            <th style={th}>Kategori</th>
            <th style={th}>Harga</th>
            <th style={th}>Berat</th>
            <th style={th}>Stok</th>
            <th style={th}>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td
                colSpan="7"
                style={{
                  padding: "25px",
                  textAlign: "center",
                }}
              >
                Belum ada produk.
              </td>
            </tr>
          ) : (
            products.map((item) => (
              <tr key={item.id}>
                <td style={td}>
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    width="80"
                    height="80"
                    style={{
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </td>

                <td style={td}>{item.nama}</td>

                <td style={td}>{item.kategori}</td>

                <td style={td}>
                  Rp {Number(item.harga).toLocaleString("id-ID")}
                </td>

                <td style={td}>
                  {item.berat || 0} gram
                </td>

                <td style={td}>
                  {item.stok || 0}
                </td>

                <td style={td}>
                  <Link
                    to={`/admin/edit-product/${item.id}`}
                  >
                    <button style={btnEdit}>
                      ✏️ Edit
                    </button>
                  </Link>

                  <button
                    style={btnHapus}
                    onClick={() => handleDelete(item.id)}
                  >
                    🗑 Hapus
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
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

const btnTambah = {
  background: "#1565C0",
  color: "#fff",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
};

const btnEdit = {
  background: "#2E7D32",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "8px",
};

const btnHapus = {
  background: "#D32F2F",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default ProductList;