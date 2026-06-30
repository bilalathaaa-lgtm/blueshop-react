import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
  getDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

const productCollection = collection(db, "products");

// ===========================
// Ambil semua produk
// ===========================

export async function getProducts() {
  const snapshot = await getDocs(productCollection);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

// ===========================
// Ambil satu produk
// ===========================

export async function getProductById(id) {
  const snapshot = await getDoc(doc(db, "products", id));

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
}

// ===========================
// Tambah Produk
// ===========================

export async function addProduct(product) {
  await addDoc(productCollection, {
    ...product,
    gambar:
      product.gambar ||
      (product.galeri?.length
        ? product.galeri[0]
        : ""),
    galeri: product.galeri || [],
    createdAt: new Date(),
  });
}

// ===========================
// Update Produk
// ===========================

export async function updateProduct(id, product) {
  await updateDoc(doc(db, "products", id), {
    ...product,
    gambar:
      product.gambar ||
      (product.galeri?.length
        ? product.galeri[0]
        : ""),
    galeri: product.galeri || [],
  });
}

// ===========================
// Hapus Produk
// ===========================

export async function deleteProduct(id) {
  await deleteDoc(doc(db, "products", id));
}