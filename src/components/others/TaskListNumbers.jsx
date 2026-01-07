import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mt-6">
      
      {/* New Tasks */}
      <div className="bg-blue-600 text-white p-5 rounded-xl shadow-md flex flex-col items-center">
        <h2 className="text-3xl font-bold">{data?.taskNumbers?.newTask}</h2>
        <h3 className="text-sm mt-1">New Tasks</h3>
      </div>

      {/* In Progress */}
      <div className="bg-yellow-500 text-white p-5 rounded-xl shadow-md flex flex-col items-center">
        <h2 className="text-3xl font-bold">{data?.taskNumbers?.active}</h2>
        <h3 className="text-sm mt-1">In Progress</h3>
      </div>

      {/* Completed */}
      <div className="bg-green-600 text-white p-5 rounded-xl shadow-md flex flex-col items-center">
        <h2 className="text-3xl font-bold">{data?.taskNumbers?.completed}</h2>
        <h3 className="text-sm mt-1">Completed</h3>
      </div>

      {/* Overdue */}
      <div className="bg-red-600 text-white p-5 rounded-xl shadow-md flex flex-col items-center">
        <h2 className="text-3xl font-bold">{data?.taskNumbers?.failed}</h2>
        <h3 className="text-sm mt-1">Overdue</h3>
      </div>

    </div>
  );
};

export default TaskListNumbers;
