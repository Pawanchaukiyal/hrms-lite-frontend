// Attendance form component
// Marks attendance for selected employee

import { useState } from "react";
import { apiRequest } from "../api/api";

function AttendanceForm({ employees, selectedEmployee, onMarked }) {
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("PRESENT");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedEmployee) return;

    setLoading(true);
    setError("");

    try {
      await apiRequest("/attendance/", {
        method: "POST",
        body: JSON.stringify({
          employee_id: selectedEmployee,
          date,
          status,
        }),
      });

      setDate("");
      onMarked();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-4">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
          required
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="PRESENT">Present</option>
          <option value="ABSENT">Absent</option>
        </select>

        <button
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Saving..." : "Mark Attendance"}
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </form>
  );
}

export default AttendanceForm;
