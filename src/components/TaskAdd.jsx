import { useState } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuid4 } from "uuid";
// import { addTask } from './features/taskSlice';
import { addTaskAsync, fetchTodo } from "./features/taskSlice";
import Modal from "./shared/Modal";
import FilterModal from "./shared/FilterModal";

// import { createTask } from './features/taskSlice';
function TaskAdd() {
  const initState = {
    title: "",
    description: "",
    date: "",
    status: "",
  };
  const [formData, setFormData] = useState(initState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isClearClose,setIsClearClose] = useState(false);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      id: uuid4(),
      ...formData,
    };
    // dispatch(addTask(newTask));
    dispatch(addTaskAsync(newTask));
    // dispatch(createTask(newTask));
    setFormData(initState);
    setIsModalOpen(false);
  };

  const openEditModal = () => {
    setIsModalOpen(true);
  };

  const handleClear = (e) => {
    e.stopPropagation(); // Prevent opening modal when clicking clear
    dispatch(fetchTodo()); // Fetch all tasks without filters
    setIsClearClose(false)
  };
  return (
    <>
      <div className="flex justify-between items-center  space-x-2 rounded-lg p-3">
      <div className="relative inline-block">
      <button
        onClick={() => {setIsFilterOpen(true); setIsClearClose(true)}}
        className="flex items-center gap-2 bg-gray-100 hover:bg-indigo-200 text-gray-700 px-4 py-1 rounded-md"
      >
        <i className="ri-filter-line text-lg"></i>
        <span className="font-medium">Filter</span>
      </button>

      {/* Small Clear Icon */}
      {isClearClose && <button
        onClick={handleClear}
        className="absolute -top-2 -right-2 border hover:border-red-500 hover:text-red-500 border-indigo-500 text-indigo-500 cursor-pointer text-xs rounded-full w-3 h-3 flex items-center justify-center shadow-md"
        title="Clear Filter"
      >
        ×
      </button>}
    </div>
        <button
          onClick={() => openEditModal()}
          className=" bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
        >
          Add Task
        </button>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <form className="mb-6" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold mb-3 text-indigo-500">
            {" "}
            Add New Task{" "}
          </h2>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Task Name"
              name="title"
              className="w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2"
              required
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="mb-4 ">
            <textarea
              placeholder="Task Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2"
              rows={3}
            ></textarea>
          </div>
          <div className="mb-4">
            <input
              type="date"
              placeholder="due date"
              name="date"
              className="w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2"
              required
              value={formData.date}
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={`w-full cursor-pointer px-3 py-3  border border-gray-600 rounded-md focus:outline-none focus:ring-2 ${
                formData.status === "" ? "text-gray-400" : "text-black"
              }`}
            >
              <option value={""} className="text-gray-400 py-2">
                Please Select status
              </option>
              <option className="text-gray-800 py-2" value={"Pending"}>
                Pending
              </option>
              <option className="text-gray-800 py-2" value={"In Progress"}>
                In Progress
              </option>
              <option className="text-gray-800 py-2" value={"Completed"}>
                Completed
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
          >
            {" "}
            Add Task
          </button>
        </form>
      </Modal>
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </>
  );
}

export default TaskAdd;
