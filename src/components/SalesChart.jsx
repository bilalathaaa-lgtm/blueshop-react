import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function SalesChart({ orders }) {

  const bulan = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Agu",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];

  const dataBulanan = new Array(12).fill(0);

  orders.forEach((item) => {

    if (!item.createdAt?.seconds) return;

    const tanggal = new Date(
      item.createdAt.seconds * 1000
    );

    const month = tanggal.getMonth();

    dataBulanan[month] += Number(
      item.total || 0
    );

  });

  const data = {
    labels: bulan,

    datasets: [
      {
        label: "Penjualan",
        data: dataBulanan,
      },
    ],
  };

  return (
    <div
      style={{
        background: "white",
        marginTop: "30px",
        padding: "20px",
        borderRadius: "12px",
        boxShadow:
          "0 3px 10px rgba(0,0,0,.1)",
      }}
    >
      <h2>Grafik Penjualan</h2>

      <Bar data={data} />
    </div>
  );
}

export default SalesChart;