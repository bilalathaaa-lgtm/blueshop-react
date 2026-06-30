import { storage } from "../firebase/firebase";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { v4 as uuid } from "uuid";

// ==========================
// Upload 1 Gambar
// ==========================

export async function uploadImage(file) {

  const imageRef = ref(
    storage,
    `products/${uuid()}-${file.name}`
  );

  await uploadBytes(imageRef, file);

  return await getDownloadURL(imageRef);

}

// ==========================
// Upload Banyak Gambar
// ==========================

export async function uploadImages(files) {

  const urls = [];

  for (const file of files) {

    const imageRef = ref(
      storage,
      `products/${uuid()}-${file.name}`
    );

    await uploadBytes(imageRef, file);

    const url = await getDownloadURL(imageRef);

    urls.push(url);

  }

  return urls;

}