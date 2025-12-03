import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const AllTask = () => {
  const [userData, setuserData] = useContext(AuthContext);
  return (
    <div
      id="TaskList"
      className="p-10 bg-[#1c1c1c] flex flex-col gap-4 rounded mt-5"
    >
        <h1 className="text-2xl">Employees Data </h1>
      <div className="bg-black py-3 px-5 rounded w-full flex">
        <h2 className="text-xl font-bold w-1/3 flex ">E-mail</h2>
        <h2 className="text-xl font-bold w-1/3 flex">FirstName</h2>
        <div className="flex font-bold w-1/3 justify-between">
          <h3>NewTask</h3>
          <h3>Active Tasks</h3>
          <h3>Completed Tasks</h3>
          <h3>Failed Tasks</h3>
        </div>
      </div>
      <div className=" overflow-auto flex flex-col gap-4">
        {userData.map(function (elem, idx) {
        return (
          <div key={idx} className="bg-transparent border-2 border-emerald-600 rounded py-3 px-5 w-full flex">
            <h2 className="text-xl w-1/3 flex">{elem.email}</h2>
            <h2 className="text-xl w-1/3 flex">{elem.firstName}</h2>
            <div className="flex w-1/3 justify-between px-10">
              <h3 className="font-semibold">{elem.taskCount.newTask}</h3>
              <h3 className="font-semibold ">{elem.taskCount.active}</h3>
              <h3 className="font-semibold">{elem.taskCount.completed}</h3>
              <h3 className="font-semibold ">{elem.taskCount.failed}</h3>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
};

export default AllTask;
