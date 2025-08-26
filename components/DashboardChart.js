import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

export default function DashboardChart({ chartConfig, chartData }) {
  const data = {
    labels: chartData.map(d => d[chartConfig.dataColumns[0]]),
    datasets: [
      {
        label: chartConfig.title,
        data: chartData.map(d => d[chartConfig.dataColumns[1]]),
        backgroundColor: chartConfig.colorScheme
      }
    ]
  };

  if (chartConfig.type === "bar") return <Bar data={data} height={chartConfig.height || 300} />;
  if (chartConfig.type === "pie") return <Pie data={data} height={chartConfig.height || 300} />;
  return null;
}
