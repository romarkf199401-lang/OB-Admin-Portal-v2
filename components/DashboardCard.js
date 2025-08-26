export default function DashboardCard({ title, value, color, textColor, icon }) {
    return (
      <div className={`${color} ${textColor} rounded-xl p-6 shadow`}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <span>{icon}</span>
        </div>
        <p className="mt-4 text-2xl font-semibold">{value}</p>
      </div>
    );
  }
  