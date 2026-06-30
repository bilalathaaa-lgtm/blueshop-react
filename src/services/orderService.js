import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  getDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

const orderCollection = collection(db, "orders");

// Tambah pesanan
export async function addOrder(order) {
  await addDoc(orderCollection, {
    ...order,
    status: "Menunggu Pembayaran",
    createdAt: serverTimestamp(),
  });
}

// Ambil semua pesanan
export async function getOrders() {
  const q = query(orderCollection, orderBy("createdAt", "desc"));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

// Detail pesanan
export async function getOrder(id) {
  const snapshot = await getDoc(doc(db, "orders", id));

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

// Update status
export async function updateOrderStatus(id, status) {
  await updateDoc(doc(db, "orders", id), {
    status,
  });
}

// Hapus pesanan
export async function deleteOrder(id) {
  await deleteDoc(doc(db, "orders", id));
}