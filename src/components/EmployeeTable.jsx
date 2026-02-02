// Employee table component
// Fetches and displays employee list with delete action

import { useEffect, useState } from "react";
import { apiRequest } from "../api/api";

function EmployeeTable({ refresh }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchEmployees() {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/employees/");
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this employee?")) return;

    try {
      await apiRequest(`/employees/${id}`, { method: "DELETE" });
      fetchEmployees();
    } catch (err) {
      alert(err.message);
    }
  }

  useEffect(() => {
    fetchEmployees();
  }, [refresh]);

  if (loading) {
    return <p className="text-gray-500">Loading employees...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (employees.length === 0) {
    return <p className="text-gray-500">No employees found.</p>;
  }

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b text-left">
          <th className="p-2">Employee ID</th>
          <th className="p-2">Name</th>
          <th className="p-2">Email</th>
          <th className="p-2">Department</th>
          <th className="p-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id} className="border-b">
            <td className="p-2">{emp.employee_id}</td>
            <td className="p-2">{emp.full_name}</td>
            <td className="p-2">{emp.email}</td>
            <td className="p-2">{emp.department}</td>
            <td className="p-2">
              <button
                onClick={() => handleDelete(emp.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeTable;
