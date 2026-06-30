import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

import { getProducts } from "../services/productService";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Gagal mengambil produk:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <>
      <Hero />

      <section
        style={{
          padding: "70px",
          background: "#f5f7fb",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            color: "#1565C0",
            fontSize: "36px",
          }}
        >
          Produk Terbaru
        </h2>

        {loading ? (
          <h3 style={{ textAlign: "center" }}>
            Memuat produk...
          </h3>
        ) : products.length === 0 ? (
          <h3 style={{ textAlign: "center" }}>
            Belum ada produk.
          </h3>
        ) : (
          <div
            style={{
              display: "flex",
              gap: "30px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}

export default Home;