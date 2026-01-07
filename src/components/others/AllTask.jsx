import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const { employees } = useContext(AuthContext); // ✅ OBJECT destructuring

  return (
  <div className="bg-[#1c1c1c] mt-6 p-4 sm:p-6 max-h-[60vh] overflow-y-auto scrollbar-hide space-y-4 rounded-xl">

    {/* Desktop Header */}
    <div className="hidden sm:grid sticky top-0 z-50 grid-cols-5 px-6 py-4 bg-[#1f1f1f] text-gray-300 text-sm font-semibold uppercase">
      <span>Employee</span>
      <span className="text-blue-400">New</span>
      <span className="text-yellow-400">Active</span>
      <span className="text-green-400">Completed</span>
      <span className="text-red-400">Failed</span>
    </div>

    {/* Rows */}
    {employees?.map((emp, index) => (
      <div
        key={index}
        className="
          bg-[#242424]
          rounded-xl
          p-4 sm:p-0
          sm:grid sm:grid-cols-5
          sm:px-6 sm:py-4
          text-white
          gap-3
        "
      >
        {/* Employee Name */}
        <div className="sm:col-span-1 font-semibold text-lg sm:text-base mb-2 sm:mb-0">
          {emp.firstName}
        </div>

        {/* Mobile Stats */}
        <div className="grid grid-cols-2 gap-3 sm:hidden">
          <Stat label="New" value={emp.taskNumbers.newTask} color="text-blue-400" />
          <Stat label="Active" value={emp.taskNumbers.active} color="text-yellow-400" />
          <Stat label="Completed" value={emp.taskNumbers.completed} color="text-green-400" />
          <Stat label="Failed" value={emp.taskNumbers.failed} color="text-red-400" />
        </div>

        {/* Desktop Stats */}
        <span className="hidden sm:block text-blue-400 font-semibold">
          {emp.taskNumbers.newTask}
        </span>
        <span className="hidden sm:block text-yellow-400 font-semibold">
          {emp.taskNumbers.active}
        </span>
        <span className="hidden sm:block text-green-400 font-semibold">
          {emp.taskNumbers.completed}
        </span>
        <span className="hidden sm:block text-red-400 font-semibold">
          {emp.taskNumbers.failed}
        </span>
      </div>
    ))}
  </div>
);

/* Small helper component */
function Stat({ label, value, color }) {
  return (
    <div className="bg-[#1f1f1f] rounded-lg p-3 flex flex-col items-center">
      <span className="text-xs uppercase text-gray-400">{label}</span>
      <span className={`text-lg font-bold ${color}`}>{value}</span>
    </div>
  );
}

};

export default AllTask;
