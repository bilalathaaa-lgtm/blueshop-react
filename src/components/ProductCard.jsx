import "./ProductCard.css";
import { useCart } from "../context/CartContext";
import Swal from "sweetalert2";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);

    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Produk ditambahkan ke keranjang",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  return (
    <div className="product-card">
      <img src={product.gambar} alt={product.nama} />

      <div className="product-info">
        <h3>{product.nama}</h3>

        <p className="price">
          Rp {product.harga.toLocaleString("id-ID")}
        </p>

        <button onClick={handleAdd}>
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
}

export default ProductCard;