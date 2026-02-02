// Attendance page
// Manages employee selection, form and list

import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceList from "../components/AttendanceList";

function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchEmployees() {
    const data = await apiRequest("/employees/");
    setEmployees(data);
  }

  async function fetchAttendance() {
    if (!selectedEmployee) return;

    setLoading(true);
    const data = await apiRequest(
      `/attendance?employee_id=${selectedEmployee}`
    );
    setRecords(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  useEffect(() => {
    fetchAttendance();
  }, [selectedEmployee]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Attendance
      </h1>

      <div className="bg-white p-4 rounded shadow space-y-4">
        <select
          value={selectedEmployee}
          onChange={(e) => setSelectedEmployee(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.full_name} ({emp.employee_id})
            </option>
          ))}
        </select>

        {selectedEmployee && (
          <AttendanceForm
            employees={employees}
            selectedEmployee={selectedEmployee}
            onMarked={fetchAttendance}
          />
        )}
      </div>

      <div className="bg-white p-4 rounded shadow">
        {selectedEmployee ? (
          <AttendanceList records={records} loading={loading} />
        ) : (
          <p className="text-gray-500">
            Select an employee to view attendance.
          </p>
        )}
      </div>
    </div>
  );
}

export default Attendance;
