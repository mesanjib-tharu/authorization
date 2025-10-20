import { useState } from 'react'
import { useDispatch } from 'react-redux';
import { v4 as uuid4 } from 'uuid';
// import { editTask } from './features/taskSlice';
// import { editTaskAsync } from './features/editTaskSlice';
import { editTaskAsync } from './features/taskSlice';
import Modal from './shared/Modal';
const TaskEdit = ({task})=> {

    const dispatch = useDispatch();
    const initState = {
        title:"",
        description:"",
        date:"",
        status:""
    }
    const [formData, setFormData] = useState(initState);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editId, setEditId] = useState(null);


    const openEditModal = () => {
      setEditId(task.id);
      setFormData({
        title: task.title,
        description: task.description,
        date: task.date,
        status: task.status,
      });
      setIsModalOpen(true);
    };


    const handleChange = (e) => {
        const { name, value } = e.target;
    
        setFormData((prev) => ({
        ...prev,
        [name]: value,
        }));
    };


    const handleSubmit = (e)=>{
        e.preventDefault();
        const newTask = {
            id: task?.id,
            ...formData
        }
        console.log("newTask ",newTask)
        // dispatch(editTask(newTask));
        dispatch(editTaskAsync(newTask))
        setFormData(initState);
        setIsModalOpen(false);
    }
      
    return (
      <>

        <div
              
              className="flex justify-between items-center rounded-lg p-3"
            >
              <button
                onClick={() => openEditModal(task)}
                className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
              >
                Edit
              </button>
            </div>
  
        {/* Reusable Modal */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <form className="mb-6" onSubmit={handleSubmit}>
            <h2 className="text-xl font-semibold mb-3 text-indigo-500">
              Edit Task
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
  
            <div className="mb-4">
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
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={`w-full cursor-pointer px-3 py-3 border border-gray-600 rounded-md focus:outline-none focus:ring-2 ${
                  formData.status === "" ? "text-gray-400" : "text-black"
                }`}
              >
                <option value="">Please Select status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
  
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
            >
              Update
            </button>
          </form>
        </Modal>
      </>
    );
}

export default TaskEdit