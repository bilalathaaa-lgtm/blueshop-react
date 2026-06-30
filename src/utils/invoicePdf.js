import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generateInvoice(order) {
  const doc = new jsPDF();

  const formatRupiah = (angka) =>
    "Rp " + Number(angka || 0).toLocaleString("id-ID");

  const tanggal = order.createdAt?.seconds
    ? new Date(order.createdAt.seconds * 1000).toLocaleString("id-ID")
    : new Date().toLocaleString("id-ID");

  const invoiceNumber =
    "INV-" +
    (order.id || Date.now()).toString().substring(0, 10);

  // Header
  doc.setFontSize(22);
  doc.text("BLUESHOP", 14, 18);

  doc.setFontSize(10);
  doc.text("Invoice Penjualan", 14, 25);

  doc.line(14, 30, 196, 30);

  // Info Invoice
  doc.setFontSize(11);

  doc.text(`Invoice : ${invoiceNumber}`, 14, 40);
  doc.text(`Tanggal : ${tanggal}`, 14, 47);

  doc.text(`Nama : ${order.nama}`, 14, 60);
  doc.text(`Telepon : ${order.telepon}`, 14, 67);

  doc.text("Alamat :", 14, 74);

  doc.text(
    order.alamat || "-",
    35,
    74,
    { maxWidth: 150 }
  );

  // Produk
  autoTable(doc, {
    startY: 90,
    head: [["Produk", "Qty", "Harga", "Subtotal"]],
    body: (order.items || []).map((item) => [
      item.nama,
      item.qty,
      formatRupiah(item.harga),
      formatRupiah(item.qty * item.harga),
    ]),
  });

  const y = doc.lastAutoTable.finalY + 10;

  doc.text(
    `Subtotal : ${formatRupiah(order.subtotal)}`,
    130,
    y
  );

  doc.text(
    `Ongkir : ${formatRupiah(order.ongkir)}`,
    130,
    y + 8
  );

  doc.setFontSize(13);

  doc.text(
    `TOTAL : ${formatRupiah(order.total)}`,
    130,
    y + 18
  );

  doc.setFontSize(11);

  doc.text(
    `Kurir : ${order.kurir}`,
    14,
    y + 10
  );

  doc.text(
    `Layanan : ${order.layanan}`,
    14,
    y + 18
  );

  doc.text(
    `Status : ${order.status}`,
    14,
    y + 26
  );

  doc.line(14, y + 36, 196, y + 36);

  doc.setFontSize(10);

  doc.text(
    "Terima kasih telah berbelanja di BlueShop.",
    14,
    y + 45
  );

  doc.save(`Invoice-${invoiceNumber}.pdf`);
}