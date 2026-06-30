import axios from "axios";

const API = "https://www.emsifa.com/api-wilayah-indonesia/api";

export async function getProvinsi() {
  const res = await axios.get(`${API}/provinces.json`);
  return res.data;
}

export async function getKabupaten(idProvinsi) {
  const res = await axios.get(
    `${API}/regencies/${idProvinsi}.json`
  );

  return res.data;
}

export async function getKecamatan(idKabupaten) {
  const res = await axios.get(
    `${API}/districts/${idKabupaten}.json`
  );

  return res.data;
}

export async function getKelurahan(idKecamatan) {
  const res = await axios.get(
    `${API}/villages/${idKecamatan}.json`
  );

  return res.data;
}