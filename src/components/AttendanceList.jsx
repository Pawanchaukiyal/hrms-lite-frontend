// Attendance list component
// Displays attendance records for employee

function AttendanceList({ records, loading }) {
  if (loading) {
    return <p className="text-gray-500">Loading attendance...</p>;
  }

  if (records.length === 0) {
    return <p className="text-gray-500">No attendance records.</p>;
  }

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b text-left">
          <th className="p-2">Date</th>
          <th className="p-2">Status</th>
        </tr>
      </thead>
      <tbody>
        {records.map((rec) => (
          <tr key={rec.id} className="border-b">
            <td className="p-2">{rec.date}</td>
            <td className="p-2">{rec.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AttendanceList;
