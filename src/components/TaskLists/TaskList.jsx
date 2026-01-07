import React from "react";
import AccepetTask from "./AccepetTask";
import ComplateTask from "./ComplateTask";
import FailedTask from "./FailedTask";
import NewTask from "./NewTask";

const TaskList = ({ data }) => {
  return (
   <div className="mt-6 max-h-[70vh] overflow-y-auto space-y-4 pr-2 scrollbar-hide">
      {data?.tasks?.map((elem, index) => {
        if (elem.newTask) {
          return <NewTask key={`task-${index}`} data={elem} />;
        } else if (elem.active) {
          return <AccepetTask key={`task-${index}`} data={elem}/>;
        } else if (elem.completed) {
          return <ComplateTask key={`task-${index}`} data={elem}/>;
        } else if (elem.failed) {
          return <FailedTask key={`task-${index}`} data={elem}/>;
        }
        return null;
      })}
    </div>
  );
};

export default TaskList;
