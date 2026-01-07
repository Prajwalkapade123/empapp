import React from "react";
import Header from "../others/Header";
import CreateTaskForm from "../others/CreateTaskForm";
import AllTask from "../others/AllTask";

const AdminDashboard = (props) => {
  return (
    <div className="min-h-screen bg-[#1c1c1c] flex flex-col overflow-hidden">

      {/* Header (fixed height) */}
      <Header
  changeUser={props.changeUser}
  user={{ role: "admin" }}
/>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden px-4 sm:px-8 py-6 space-y-6">

        {/* Create Task Form */}
        <div className="w-full">
          <CreateTaskForm />
        </div>

        {/* Task List (Scrollable Section) */}
        <div className="flex-1 overflow-hidden">
          <AllTask />
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
