import React from 'react'
import { useContext,useState } from 'react';
import NewTask from '../TaskLists/NewTask';
import { AuthContext } from '../../context/AuthProvider';

const CreateTaskForm = () => {

const { employees, setEmployees } = useContext(AuthContext);

  const [taskTitle , setTaskTitle]= useState('');
  const [taskDesc , setTaskDesc]= useState('');
  const [taskDate , setTaskDate]= useState('');
  const [asignTo , setAsignTO]= useState('');
  const [taskCategory , setTaskCategory]= useState('');

  
 

const submitHandler = (e) => {
  e.preventDefault();

  const newTask = {
    title: taskTitle,
    description: taskDesc,
    date: taskDate,
    category: taskCategory,
    active: false,
    newTask: true,
    completed: false,
    failed: false,
  };

  const updatedEmployees = employees.map((emp) => {
    if (emp.firstName === asignTo) {
      return {
        ...emp,
        tasks: [...emp.tasks, newTask],
        taskNumbers: {
          ...emp.taskNumbers,
          newTask: emp.taskNumbers.newTask + 1,
        },
      };
    }
    return emp;
  });

  setEmployees(updatedEmployees);
  localStorage.setItem("employees", JSON.stringify(updatedEmployees));

  setAsignTO("");
  setTaskTitle("");
  setTaskDesc("");
  setTaskCategory("");
  setTaskDate("");
};



  return (
    <div className="w-full max-w-3xl mx-auto mt-10 bg-[#222] rounded-xl shadow-lg p-6 sm:p-8">
      
      <h2 className="text-2xl font-semibold text-white mb-6">
        Create New Task
      </h2>

      <form onSubmit={submitHandler} className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Title */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-300 mb-1">
            Title
          </label>
          <input
            value={taskTitle} 
            onChange={(e)=>{
              setTaskTitle(e.target.value);
            }}
            type="text"
            placeholder="Enter task title"
            className="w-full bg-[#1c1c1c] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm text-gray-300 mb-1">
            Date
          </label>
          <input
            value={taskDate} 
            onChange={(e)=>{
              setTaskDate(e.target.value);
            }}
            type="date"
            className="w-full bg-[#1c1c1c] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Assigned To */}
        <div>
          <label className="block text-sm text-gray-300 mb-1">
            Assigned To
          </label>
          <input
            value={asignTo} 
            onChange={(e)=>{
              setAsignTO(e.target.value);
            }}
            type="text"
            placeholder="Employee name"
            className="w-full bg-[#1c1c1c] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-300 mb-1">
            Category
          </label>
          <select
            value={taskCategory} 
            onChange={(e)=>{
              setTaskCategory(e.target.value);
            }}
            className="w-full bg-[#1c1c1c] border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select category</option>
            <option>Design</option>
            <option>Development</option>
            <option>Testing</option>
            <option>Deployment</option>
          </select>
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-300 mb-1">
            Description
          </label>
          <textarea
            value={taskDesc} 
            onChange={(e)=>{
              setTaskDesc(e.target.value);
            }}
            rows="4"
            placeholder="Task description"
            className="w-full bg-[#1c1c1c] border border-gray-700 rounded-lg px-4 py-2 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        {/* Button */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-200"
          >
            Create Task
          </button>
        </div>

      </form>
    </div>
  );
};

export default CreateTaskForm;
