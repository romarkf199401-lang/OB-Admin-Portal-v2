// dashboardConfig.js

const dashboardConfig = {
    cards: [
      {
        id: "totalEmployees",
        title: "Total Employees",
        valueFormula: (data) => data.Employees.length, // function to calculate value
        color: "bg-blue-500",
        textColor: "text-white",
        icon: "users" // optional, could be used with an icon library
      },
      {
        id: "presentToday",
        title: "Present Today",
        valueFormula: (data) => {
          const today = new Date().toISOString().slice(0, 10);
          return data.Attendance.filter(a => a.date === today && a.timeIn).length;
        },
        color: "bg-green-500",
        textColor: "text-white",
        icon: "check-circle"
      }
    ],
  
    charts: [
      {
        id: "monthlyAttendance",
        title: "Monthly Attendance",
        type: "bar", // bar, line, pie
        dataColumns: ["EmployeeName", "DaysPresent"], // columns from Google Sheets
        colorScheme: ["#3B82F6", "#10B981", "#F59E0B"],
        gridLines: true
      },
      {
        id: "roleDistribution",
        title: "Role Distribution",
        type: "pie",
        dataColumns: ["Role", "Count"],
        colorScheme: ["#6366F1", "#F43F5E", "#FBBF24"]
      }
    ],
  
    tables: [
      {
        id: "recentAttendance",
        title: "Recent Attendance",
        columns: [
          { label: "Employee Name", key: "EmployeeName" },
          { label: "Date", key: "Date" },
          { label: "Time In", key: "TimeIn" },
          { label: "Time Out", key: "TimeOut" }
        ],
        rowsLimit: 10,
        striped: true,
        hover: true
      }
    ],
  
    styles: {
      dashboardBg: "bg-gray-50",
      cardBorderRadius: "rounded-xl",
      cardPadding: "p-6",
      chartHeight: 300,
      tableBorderColor: "border-gray-200",
      fontFamily: "Inter, sans-serif"
    }
  };
  
  export default dashboardConfig;
  