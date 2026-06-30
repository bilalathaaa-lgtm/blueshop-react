import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { useCart } from "../context/CartContext";
import couriers from "../data/couriers";

import {
  getProvinsi,
  getKabupaten,
  getKecamatan,
  getKelurahan,
} from "../api/wilayah";

import { addOrder } from "../services/orderService";

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    clearCart,
  } = useCart();

  const subtotal = cart.reduce(
    (total, item) => total + item.harga * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <div
        style={{
          maxWidth: "700px",
          margin: "80px auto",
          textAlign: "center",
        }}
      >
        <h2>Keranjang Masih Kosong</h2>

        <p>
          Silakan tambahkan produk terlebih dahulu.
        </p>
      </div>
    );
  }

  // =====================
  // DATA CUSTOMER
  // =====================

  const [nama, setNama] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");
  const [kodePos, setKodePos] = useState("");

  const [loading, setLoading] = useState(false);

  // =====================
  // DATA WILAYAH
  // =====================

  const [provinsi, setProvinsi] = useState([]);
  const [kabupaten, setKabupaten] = useState([]);
  const [kecamatan, setKecamatan] = useState([]);
  const [kelurahan, setKelurahan] = useState([]);

  const [provinsiId, setProvinsiId] = useState("");
  const [kabupatenId, setKabupatenId] = useState("");
  const [kecamatanId, setKecamatanId] = useState("");
  const [selectedKelurahan, setSelectedKelurahan] =
    useState("");

  useEffect(() => {
    loadProvinsi();
  }, []);

  async function loadProvinsi() {
    const data = await getProvinsi();
    setProvinsi(data);
  }

  async function handleProvinsi(e) {
    const id = e.target.value;

    setProvinsiId(id);

    setKabupaten([]);
    setKecamatan([]);
    setKelurahan([]);

    const data = await getKabupaten(id);

    setKabupaten(data);
  }

  async function handleKabupaten(e) {
    const id = e.target.value;

    setKabupatenId(id);

    setKecamatan([]);
    setKelurahan([]);

    const data = await getKecamatan(id);

    setKecamatan(data);
  }

  async function handleKecamatan(e) {
    const id = e.target.value;

    setKecamatanId(id);

    const data = await getKelurahan(id);

    setKelurahan(data);
  }

  // =====================
  // KURIR
  // =====================

  const [shippingType, setShippingType] =
    useState("regular");

  const regularCouriers = couriers.filter(
    (item) =>
      item.nama !== "GoSend" &&
      item.nama !== "GrabExpress"
  );

  const instantCouriers = couriers.filter(
    (item) =>
      item.nama === "GoSend" ||
      item.nama === "GrabExpress"
  );

  const [selectedCourier, setSelectedCourier] =
    useState(regularCouriers[0]);

  const [selectedService, setSelectedService] =
    useState(regularCouriers[0].layanan[0]);

  const total =
    subtotal + selectedService.ongkir;

  async function handleCheckout() {
    if (
      !nama ||
      !telepon ||
      !alamat ||
      !kodePos ||
      !provinsiId ||
      !kabupatenId ||
      !kecamatanId ||
      !selectedKelurahan
    ) {
      Swal.fire({
        icon: "warning",
        title: "Data belum lengkap",
        text: "Lengkapi seluruh data penerima.",
      });

      return;
    }

    try {
      setLoading(true);

      await addOrder({
        nama,
        telepon,
        alamat,
        kodePos,

        provinsi: provinsiId,
        kabupaten: kabupatenId,
        kecamatan: kecamatanId,
        kelurahan: selectedKelurahan,

        kurir: selectedCourier.nama,
        layanan: selectedService.nama,
        estimasi: selectedService.estimasi,

        subtotal,
        ongkir: selectedService.ongkir,
        total,

        status: "Menunggu Pembayaran",

        items: cart,
      });

      clearCart();

      await Swal.fire({
        icon: "success",
        title: "Pesanan Berhasil",
        text: "Pesanan berhasil dibuat.",
      });

      navigate("/");

    } catch (error) {

      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Terjadi Kesalahan",
      });

    } finally {

      setLoading(false);

    }
    const handleType = (e) => {
    const type = e.target.value;

    setShippingType(type);

    if (type === "regular") {
      setSelectedCourier(regularCouriers[0]);
      setSelectedService(regularCouriers[0].layanan[0]);
    } else {
      setSelectedCourier(instantCouriers[0]);
      setSelectedService(instantCouriers[0].layanan[0]);
    }
  };

  const handleCourier = (e) => {
    const list =
      shippingType === "regular"
        ? regularCouriers
        : instantCouriers;

    const courier = list.find(
      (item) => item.nama === e.target.value
    );

    setSelectedCourier(courier);
    setSelectedService(courier.layanan[0]);
  };

  const handleService = (e) => {
    const service = selectedCourier.layanan.find(
      (item) => item.nama === e.target.value
    );

    setSelectedService(service);
  };

  return (
    <div
      style={{
        maxWidth: "850px",
        margin: "40px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: "15px",
        boxShadow: "0 3px 10px rgba(0,0,0,.1)",
      }}
    >
      <h1>Checkout</h1>

      <h3>Data Penerima</h3>

      <input
        placeholder="Nama Lengkap"
        style={input}
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />

      <input
        placeholder="Nomor HP"
        style={input}
        value={telepon}
        onChange={(e) => setTelepon(e.target.value)}
      />

      <h3>Alamat Pengiriman</h3>

      <select
        style={input}
        value={provinsiId}
        onChange={handleProvinsi}
      >
        <option value="">
          Pilih Provinsi
        </option>

        {provinsi.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {item.name}
          </option>
        ))}
      </select>

      <select
        style={input}
        value={kabupatenId}
        onChange={handleKabupaten}
      >
        <option value="">
          Pilih Kabupaten
        </option>

        {kabupaten.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {item.name}
          </option>
        ))}
      </select>

      <select
        style={input}
        value={kecamatanId}
        onChange={handleKecamatan}
      >
        <option value="">
          Pilih Kecamatan
        </option>

        {kecamatan.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {item.name}
          </option>
        ))}
      </select>

      <select
        style={input}
        value={selectedKelurahan}
        onChange={(e) =>
          setSelectedKelurahan(
            e.target.value
          )
        }
      >
        <option value="">
          Pilih Kelurahan
        </option>

        {kelurahan.map((item) => (
          <option
            key={item.id}
            value={item.name}
          >
            {item.name}
          </option>
        ))}
      </select>

      <input
        placeholder="Kode Pos"
        style={input}
        value={kodePos}
        onChange={(e) =>
          setKodePos(e.target.value)
        }
      />

      <textarea
        placeholder="Alamat Lengkap"
        value={alamat}
        onChange={(e) =>
          setAlamat(e.target.value)
        }
        style={{
          ...input,
          height: "100px",
        }}
      />

      <h3>Metode Pengiriman</h3>

      <select
        style={input}
        value={shippingType}
        onChange={handleType}
      >
        <option value="regular">
          🚚 Kurir Reguler
        </option>

        <option value="instant">
          🛵 GoSend / GrabExpress
        </option>
      </select>

      <select
        style={input}
        value={selectedCourier.nama}
        onChange={handleCourier}
      >
        {(shippingType === "regular"
          ? regularCouriers
          : instantCouriers
        ).map((item) => (
          <option
            key={item.nama}
            value={item.nama}
          >
            {item.nama}
          </option>
        ))}
      </select>

      <select
        style={input}
        value={selectedService.nama}
        onChange={handleService}
      >
        {selectedCourier.layanan.map((item) => (
          <option
            key={item.nama}
            value={item.nama}
          >
            {item.nama}
          </option>
        ))}
      </select>

      <div
        style={{
          background: "#E3F2FD",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <p>
          <b>Kurir :</b> {selectedCourier.nama}
        </p>

        <p>
          <b>Layanan :</b>{" "}
          {selectedService.nama}
        </p>

        <p>
          <b>Estimasi :</b>{" "}
          {selectedService.estimasi}
        </p>
      </div>

      <hr />

      <h3>
        Subtotal :
        Rp{" "}
        {subtotal.toLocaleString("id-ID")}
      </h3>

      <h3>
        Ongkir :
        Rp{" "}
        {selectedService.ongkir.toLocaleString(
          "id-ID"
        )}
      </h3>

      <h2
        style={{
          color: "#1565C0",
        }}
      >
        Total :
        Rp {total.toLocaleString("id-ID")}
      </h2>
            <button
        style={button}
        onClick={handleCheckout}
        disabled={loading}
      >
        {loading
          ? "Menyimpan Pesanan..."
          : "Bayar Sekarang"}
      </button>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  fontSize: "15px",
  outline: "none",
  boxSizing: "border-box",
};

const button = {
  width: "100%",
  padding: "15px",
  background: "#1565C0",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
  marginTop: "15px",
};

export default Checkout;
}