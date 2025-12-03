import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthProvider";

const CreateTask = () => {
  const [userData, setuserData] = useContext(AuthContext);

  const [taskTitle, settaskTitle] = useState("");
  const [taskDate, settaskDate] = useState("");
  const [Assign, setAssign] = useState("");
  const [category, setcategory] = useState("");
  const [taskDescription, settaskDescription] = useState("");
  const [Newtask, setNewTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const newTaskObj = {
      taskTitle,
      taskDate,
      category,
      taskDescription,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };

    const data = userData;

    data.forEach((elem) => {
      if (Assign == elem.firstName) {
        elem.tasks.push(newTaskObj);
        elem.taskCount.newTask = elem.taskCount.newTask + 1;
      }
    });
    setuserData(data);

    settaskTitle("");
    setAssign("");
    setcategory("");
    settaskDescription("");
    settaskDate("");
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex h-full w-full p-10 rounded mt-10 gap-40 bg-[#1c1c1c] justify-between items-center"
      >
        <div className="w-1/2 flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h3>Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => settaskTitle(e.target.value)}
              className="outline-none border-2 rounded-lg px-4 py-3 w-fullplaceholder:text-gray-400"
              type="text"
              placeholder="Make A Ui Design"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3>Date</h3>
            <input
              value={taskDate}
              onChange={(e) => settaskDate(e.target.value)}
              className="outline-none border-2 rounded-lg px-4 py-3 w-fullplaceholder:text-gray-400"
              type="date"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3>Assign To</h3>
            <input
              value={Assign}
              onChange={(e) => setAssign(e.target.value)}
              className="outline-none border-2 rounded-lg px-4 py-3 w-fullplaceholder:text-gray-400"
              type="text"
              placeholder="Employee Name"
            />
          </div>
          <div className="flex flex-col gap-1">
            <h3>Category</h3>
            <input
              value={category}
              onChange={(e) => setcategory(e.target.value)}
              className="outline-none border-2 rounded-lg px-4 py-3 w-fullplaceholder:text-gray-400"
              type="text"
              placeholder="Design, Dev etc."
            />
          </div>
        </div>
        <div className="w-1/2 flex flex-col gap-1">
          <h3>Task Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => settaskDescription(e.target.value)}
            className="outline-none border-2 rounded-lg px-4 py-3  placeholder:text-gray-400 h-75"
            placeholder="Enter Your taskDescriptionription"
            name=""
            id=""
          ></textarea>
          <button className=" bg-emerald-600 cursor-pointer hover:bg-emerald-700 active:scale-98 mt-2 rounded-lg py-2">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
