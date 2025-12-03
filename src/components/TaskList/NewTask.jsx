import React from "react";

const NewTask = ({data}) => {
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
      <div className="flex mt-5">
        <button className="bg-purple-500 w-full py-1 px-2 text-sm cursor-pointer hover:bg-purple-600 active:scale-98 rounded ">
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
