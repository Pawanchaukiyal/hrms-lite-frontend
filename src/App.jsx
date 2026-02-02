// Main app layout
// Handles simple page navigation

import { useState } from "react";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";

function App() {
  const [page, setPage] = useState("employees");

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow px-6 py-4 flex gap-6">
        <button
          onClick={() => setPage("employees")}
          className="font-medium text-gray-700"
        >
          Employees
        </button>
        <button
          onClick={() => setPage("attendance")}
          className="font-medium text-gray-700"
        >
          Attendance
        </button>
      </nav>

      <main className="p-6">
        {page === "employees" && <Employees />}
        {page === "attendance" && <Attendance />}
      </main>
    </div>
  );
}

export default App;
