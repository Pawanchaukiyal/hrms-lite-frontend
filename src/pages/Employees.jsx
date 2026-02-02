// Employees page
// Combines employee form and table

import { useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

function Employees() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Employees
      </h1>

      <div className="bg-white p-4 rounded shadow">
        <EmployeeForm onEmployeeAdded={() => setRefresh(!refresh)} />
      </div>

      <div className="bg-white p-4 rounded shadow">
        <EmployeeTable refresh={refresh} />
      </div>
    </div>
  );
}

export default Employees;
