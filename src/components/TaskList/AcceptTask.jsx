import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AcceptTask = ({data}) => {

  const [userData, setuserData] = useContext(AuthContext)
  const taskdata = userData
  const marksascompleted =  () => {
    taskdata.map((employees) => {
      employees.tasks.forEach((elem,idx) => {
        if(data.taskTitle == elem.taskTitle){
          elem.completed = true
          elem.active = false
          taskdata[idx].taskCount.completed += 1
          taskdata[idx].taskCount.active -= 1
        }
      })
    })
    
    setuserData(taskdata)
    localStorage.setItem('employees',JSON.stringify(userData))
  }



  return (
    <div id="TaskList" className="bg-red-400  shrink-0 overflow-auto h-full w-[300px] p-5 rounded-xl">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-500 rounded-lg px-3 py-1 text-sm font-medium">
          {data.category}
        </h3>
        <h4 className="text-sm">{data.taskDate}</h4>
      </div>
      <div className="flex flex-col">
        <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
        <p className="mt-2 text-sm">
          {data.taskDescription}
        </p>
      </div>
      <div className="flex justify-between gap-4 flex-col mt-5">
        <button 
        onClick={marksascompleted}
        className="bg-green-400 py-1 px-2 text-sm cursor-pointer hover:bg-green-600 active:scale-98 rounded ">
          Mark As Completed
        </button>
        <button className="bg-red-500 py-1 px-2 text-sm cursor-pointer hover:bg-red-600 active:scale-98 rounded ">
          Mark As Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
