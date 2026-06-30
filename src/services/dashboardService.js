import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export async function getDashboardData() {
  const productSnapshot = await getDocs(
    collection(db, "products")
  );

  const orderSnapshot = await getDocs(
    collection(db, "orders")
  );

  const products = productSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  const orders = orderSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  const totalProduk = products.length;

  const totalPesanan = orders.length;

  const totalPendapatan = orders.reduce(
    (total, item) =>
      total + Number(item.total || 0),
    0
  );

  const menunggu = orders.filter(
    (item) =>
      item.status === "Menunggu Pembayaran"
  ).length;

  const diproses = orders.filter(
    (item) =>
      item.status === "Diproses"
  ).length;

  const dikirim = orders.filter(
    (item) =>
      item.status === "Dikirim"
  ).length;

  const selesai = orders.filter(
    (item) =>
      item.status === "Selesai"
  ).length;

  return {
    totalProduk,
    totalPesanan,
    totalPendapatan,
    menunggu,
    diproses,
    dikirim,
    selesai,
    orders,
  };
}