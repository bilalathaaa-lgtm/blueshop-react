```jsx
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import Swal from "sweetalert2";
import { auth } from "../firebase/firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Data Belum Lengkap",
        text: "Silakan isi email dan password.",
      });
      return;
    }

    try {
      setLoading(true);

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      await Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        text: "Selamat datang Admin",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/dashboard");

    } catch (error) {

      let pesan = "Terjadi kesalahan.";

      switch (error.code) {
        case "auth/invalid-credential":
          pesan = "Email atau password salah.";
          break;

        case "auth/user-not-found":
          pesan = "Akun tidak ditemukan.";
          break;

        case "auth/wrong-password":
          pesan = "Password salah.";
          break;

        case "auth/too-many-requests":
          pesan = "Terlalu banyak percobaan login.";
          break;

        default:
          pesan = error.message;
      }

      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: pesan,
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "80px auto",
        padding: "30px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 3px 10px rgba(0,0,0,.15)",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#1565C0",
        }}
      >
        Login Admin
      </h1>

      <form onSubmit={login}>

        <input
          type="email"
          placeholder="Email"
          style={input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={{
            ...button,
            opacity: loading ? 0.7 : 1,
          }}
          disabled={loading}
        >
          {loading ? "Sedang Login..." : "Login"}
        </button>

      </form>
    </div>
  );
}

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  fontSize: "15px",
};

const button = {
  width: "100%",
  padding: "14px",
  background: "#1565C0",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

export default Login;
```
