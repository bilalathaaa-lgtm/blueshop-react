import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

import {
  getProductById,
  updateProduct,
} from "../services/productService";

import {
  uploadImages,
} from "../services/uploadService";

function EditProduct() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("");
  const [berat, setBerat] = useState("");
  const [stok, setStok] = useState("");

  const [oldGallery, setOldGallery] =
    useState([]);

  const [files, setFiles] =
    useState([]);

  const [preview, setPreview] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    loadProduct();

  }, []);

  async function loadProduct() {

    const product =
      await getProductById(id);

    if (!product) return;

    setNama(product.nama || "");

    setHarga(product.harga || "");

    setKategori(product.kategori || "");

    setBerat(product.berat || "");

    setStok(product.stok || "");

    if (
      product.galeri &&
      product.galeri.length > 0
    ) {

      setOldGallery(product.galeri);

    } else if (product.gambar) {

      setOldGallery([
        product.gambar,
      ]);

    }

  }

  function handleImageChange(e) {

    const selected =
      Array.from(e.target.files);

    setFiles(selected);

    setPreview(

      selected.map((file) =>
        URL.createObjectURL(file)
      )

    );

  }

  async function handleSubmit(e) {

    e.preventDefault();

    setLoading(true);

    try {

      let gallery =
        oldGallery;
              if (files.length > 0) {

        gallery =
          await uploadImages(files);

      }

      await updateProduct(id, {

        nama,

        harga: Number(harga),

        kategori,

        berat: Number(berat),

        stok: Number(stok),

        gambar:
          gallery.length > 0
            ? gallery[0]
            : "",

        galeri: gallery,

      });

      Swal.fire({

        icon: "success",

        title: "Berhasil",

        text:
          "Produk berhasil diperbarui",

      });

      navigate("/admin/products");

    } catch (err) {

      console.log(err);

      Swal.fire({

        icon: "error",

        title: "Gagal",

        text:
          "Terjadi kesalahan.",

      });

    } finally {

      setLoading(false);

    }

  }

  return (

    <div

      style={{

        maxWidth: "700px",

        margin: "40px auto",

        background: "#fff",

        padding: "30px",

        borderRadius: "12px",

        boxShadow:
          "0 3px 10px rgba(0,0,0,.1)",

      }}

    >

      <h1>Edit Produk</h1>

      <form
        onSubmit={handleSubmit}
      >

        <input

          style={input}

          placeholder="Nama Produk"

          value={nama}

          onChange={(e) =>
            setNama(e.target.value)
          }

        />

        <input

          style={input}

          type="number"

          placeholder="Harga"

          value={harga}

          onChange={(e) =>
            setHarga(e.target.value)
          }

        />

        <input

          style={input}

          placeholder="Kategori"

          value={kategori}

          onChange={(e) =>
            setKategori(e.target.value)
          }

        />

        <input

          style={input}

          type="number"

          placeholder="Berat"

          value={berat}

          onChange={(e) =>
            setBerat(e.target.value)
          }

        />
                <input
          style={input}
          type="number"
          placeholder="Stok"
          value={stok}
          onChange={(e) =>
            setStok(e.target.value)
          }
        />

        <h3>Galeri Saat Ini</h3>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          {oldGallery.map((img, index) => (
            <div key={index}>
              <img
                src={img}
                alt=""
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  border: "1px solid #ddd",
                }}
              />

              {index === 0 && (
                <p
                  style={{
                    textAlign: "center",
                    fontSize: "12px",
                    color: "#1565C0",
                    fontWeight: "bold",
                  }}
                >
                  Cover
                </p>
              )}
            </div>
          ))}
        </div>

        <label
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
          }}
        >
          Ganti Galeri (Opsional)
        </label>

        <input
          type="file"
          id="gambar"
          multiple
          accept="image/*"
          style={input}
          onChange={handleImageChange}
        />

        {preview.length > 0 && (
          <>
            <h3>Preview Gambar Baru</h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              {preview.map((img, index) => (
                <div key={index}>
                  <img
                    src={img}
                    alt=""
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "8px",
                      border: "1px solid #ddd",
                    }}
                  />

                  {index === 0 && (
                    <p
                      style={{
                        textAlign: "center",
                        fontSize: "12px",
                        color: "#1565C0",
                        fontWeight: "bold",
                      }}
                    >
                      Cover Baru
                    </p>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
                <button
          style={button}
          disabled={loading}
        >
          {loading
            ? "Menyimpan..."
            : "Update Produk"}
        </button>

      </form>

    </div>

  );

}

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const button = {
  width: "100%",
  padding: "14px",
  background: "#1565C0",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

export default EditProduct;