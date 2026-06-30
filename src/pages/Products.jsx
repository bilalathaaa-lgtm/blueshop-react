import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div style={{ padding: "80px" }}>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          color: "#1565C0",
        }}
      >
        Semua Produk
      </h1>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          justifyContent: "center",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;