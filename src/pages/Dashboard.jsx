import React, { useEffect } from 'react'
import TaskList from '../components/TaskList';
import TaskAdd from '../components/TaskAdd';
import { useSelector,useDispatch } from 'react-redux';
import { fetchTodo } from '../components/features/taskSlice';
function Dashboard() {
  const tasks = useSelector((state)=> state?.tasks?.tasks)
  
  const dispatch = useDispatch();

  console.log("tasks at dashboard ",tasks)

  const pendingCount = tasks.filter(task => task.status.toLowerCase() === "pending").length;
  const inProgressCount = tasks.filter(task => task.status.toLowerCase() === "in progress").length;
  const completedCount = tasks.filter(task => task.status.toLowerCase() === "completed").length;
  
  return (
    <div className='min-h-screen bg-gray-50 p-6'>
           {/* Header */}
           <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Task Tracker Dashboard</h1>

      </div>
    
    <div className="flex justify-between gap-6 mb-8">
{/* Summary Cards */}
<div className="grid grid-cols-4 sm:grid-cols-4 gap-6 ">
        <div className="bg-white rounded-2xl shadow p-5 text-center">
          <h3 className="text-gray-500 text-sm mb-1 text-nowrap">Total Tasks</h3>
          <p className="text-2xl font-semibold text-gray-800">{ tasks?.length ? tasks?.length : 0}</p>
        </div>        <div className="bg-yellow-50 rounded-2xl shadow p-5 text-center">
          <h3 className="text-yellow-600 text-sm mb-1">Pending</h3>
          <p className="text-2xl font-semibold text-yellow-700">{pendingCount}</p>
        </div>
        <div className="bg-yellow-50 rounded-2xl shadow p-5 text-center">
          <h3 className="text-yellow-600 text-sm mb-1 text-nowrap">In-Progress</h3>
          <p className="text-2xl font-semibold text-yellow-700">{inProgressCount}</p>
        </div>
        <div className="bg-green-50 rounded-2xl shadow p-5 text-center">
          <h3 className="text-green-600 text-sm mb-1">Completed</h3>
          <p className="text-2xl font-semibold text-green-700">{completedCount}</p>
        </div>
      </div>
      <TaskAdd />
</div>
      <TaskList />
      </div>
  )
}

export default Dashboard