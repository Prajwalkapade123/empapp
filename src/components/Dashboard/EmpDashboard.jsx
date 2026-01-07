import React,{useState,useEffect} from 'react'
import Header from '../others/Header.jsx';
import TaskListNumbers from '../others/TaskListNumbers.jsx';
import TaskList from '../TaskLists/TaskList.jsx';

const EmpDashboard = ({ data, changeUser }) => {
  if (!data) return null;

  return (
    <div className="pt-24 p-10 bg-[#1c1c1c] min-h-screen">
      <Header
  changeUser={changeUser}
  user={data}   // 👈 employee object
/>

      <TaskListNumbers data={data} />
      <TaskList data={data} />
    </div>
  );
};

export default EmpDashboard;
