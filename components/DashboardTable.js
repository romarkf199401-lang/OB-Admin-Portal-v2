export default function DashboardTable({ tableConfig, tableData }) {
    const rows = tableData.slice(0, tableConfig.rowsLimit || tableData.length);
    return (
      <div className="overflow-x-auto">
        <table className={`min-w-full border ${tableConfig.borderColor || "border-gray-200"}`}>
          <thead>
            <tr>
              {tableConfig.columns.map(col => (
                <th key={col.key} className="px-4 py-2 text-left">{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} className={`${idx % 2 === 0 ? "bg-gray-50" : ""} hover:bg-gray-100`}>
                {tableConfig.columns.map(col => (
                  <td key={col.key} className="px-4 py-2">{row[col.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  