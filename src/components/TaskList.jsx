import { useCallback, useEffect, useState } from "react";
import { useSelector,useDispatch } from "react-redux";
// import { deleteTask, fetchTodo } from "./features/taskSlice";
import {  fetchTodo } from "./features/taskSlice";
import TaskEdit from "./TaskEdit";
import { deleteTaskAsync } from "./features/taskSlice";
import Search from "./shared/Search";

const TaskList = ()=>{
    const tasks = useSelector((state)=> state?.tasks?.tasks)
    const loading = useSelector((state)=> state?.tasks?.loading)
    const error = useSelector((state)=> state?.tasks?.error)

   
    const dispatch = useDispatch();

    useEffect(()=>{
        dispatch(fetchTodo())
    },[dispatch])


    const handleDelete = (id)=>{
        dispatch(deleteTaskAsync(id))
    }

    // useCallback ensures handleSearch reference is stable
  const handleSearch = useCallback(
    (query) => {
      dispatch(fetchTodo({ title: query })); // call API with filter
    },
    [dispatch] // only changes if dispatch changes
  );

    
     return(
        <div>
            <Search onSearch={handleSearch} /> 
            <ul className="space-y-4">
                {
                    loading ? <p>Task Loading</p> : error ?<p>There is an error as {error}</p>   : tasks?.map(task=>(
                        <li  key={task?.id} className="flex justify-between bg-gray-50 p-4 rounded-md"><div>
                            <h3 className="text-lg font-medium text-gray-800">{task?.title}</h3>
                            {task?.description && <p className="text-gray-800"> {task?.description}</p>}
                            {task?.date && <p className="text-gray-800"> {task?.date}</p>}
                            <p className="mt-1 text-sm font-semibold">
                                Status: <span className="italic underline">{task?.status}</span></p>
                            </div>
                            <div className="flex justify-between">
                                <TaskEdit task={task}/>
                                <div
              
              className="flex justify-between items-center  rounded-lg p-3"
            >
                                <button onClick={()=> handleDelete(task.id)} 
                                className="px-3 py-1 border border-red-600 text-gray-600 hover:text-white rounded-md hover:bg-red-600 cursor-pointer">Delete</button>
                           </div>
                            </div>

                            </li>
                    ))
                }
            </ul>
        </div>
     )
}

export default TaskList