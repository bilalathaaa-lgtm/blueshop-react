import { useCart } from "../context/CartContext";

function Cart() {

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const total = cart.reduce(
    (a, b) => a + b.harga * b.qty,
    0
  );

  return (
    <div style={{ padding: "60px" }}>

      <h1>Keranjang Belanja</h1>

      {cart.length === 0 ? (
        <p>Keranjang masih kosong.</p>
      ) : (
        <>
          {cart.map((item) => (

            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "20px",
                borderBottom: "1px solid #ddd",
                paddingBottom: "15px",
              }}
            >
              <div>

                <h3>{item.nama}</h3>

                <p>
                  Rp {item.harga.toLocaleString("id-ID")}
                </p>

              </div>

              <div>

                <button onClick={() => decreaseQty(item.id)}>
                  -
                </button>

                <span
                  style={{
                    margin: "0 15px",
                  }}
                >
                  {item.qty}
                </span>

                <button onClick={() => increaseQty(item.id)}>
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    marginLeft: "15px",
                  }}
                >
                  Hapus
                </button>

              </div>
            </div>

          ))}

          <h2>
            Total :
            Rp {total.toLocaleString("id-ID")}
          </h2>

        </>
      )}

    </div>
  );
}

export default Cart;