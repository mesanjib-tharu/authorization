import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const Base_URL = import.meta.env.VITE_BASE_URL;


const initialState = {
  tasks: [],
  loading: false,
  error: null,
  status: "All",
};

// // Fetch all tasks
// export const fetchTodo = createAsyncThunk("tasks/fetchTodo", async () => {
//   const url = `${Base_URL}/tasks`;
//   console.log("base url ",url)
//   const token = localStorage.getItem("token");

//   const response = await fetch(url, {
//     method: "GET",
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   const data = await response.json();

//   return data?.map((task) => ({
//     id: task?._id,
//     title: task?.title,
//     description: task?.description,
//     date: task?.date,
//     status: task?.status,
//   }));
// });


// Fetch all or filtered tasks
export const fetchTodo = createAsyncThunk(
  "tasks/fetchTodo",
  async ({ title = "", status = "All" } = {}) => {
    const token = localStorage.getItem("token");
    let url = `${Base_URL}/tasks`;

    // Build query params if filter applied
    const params = new URLSearchParams();

    if (title.trim() !== "") params.append("title", title.trim());
    if (status && status !== "All") params.append("status", status);

    // Add query string if there are any filters
    if ([...params].length > 0) url += `?${params.toString()}`;

    console.log("Fetching tasks from:", url);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error("Failed to fetch tasks");

    const data = await response.json();

    return data?.map((task) => ({
      id: task?._id,
      title: task?.title,
      description: task?.description,
      date: task?.date,
      status: task?.status,
    }));
  }
);



// Add new task
export const addTaskAsync = createAsyncThunk(
  "tasks/addTaskAsync",
  async (taskData, { rejectWithValue }) => {
    try {
      const url = `${Base_URL}/tasks`;
      const token = localStorage.getItem("token");

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const data = await response.json();
      return {
        id: data?._id,
        title: data?.title,
        description: data?.description,
        date: data?.date,
        status: data?.status,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Edit existing task
export const editTaskAsync = createAsyncThunk(
  "tasks/editTaskAsync",
  async (taskData, { rejectWithValue }) => {
    try {
      const url = `${Base_URL}/tasks/${taskData.id}`;
      const token = localStorage.getItem("token");

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      const data = await response.json();
      return {
        id: data?._id,
        title: data?.title,
        description: data?.description,
        date: data?.date,
        status: data?.status,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Delete task
export const deleteTaskAsync = createAsyncThunk(
  "tasks/deleteTaskAsync",
  async (taskId, { rejectWithValue }) => {
    try {
      const url = `${Base_URL}/tasks/${taskId}`;
      const token = localStorage.getItem("token");

      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      return taskId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const filterTasksAsync = createAsyncThunk(
    "tasks/filterTasksAsync",
    async ({ title = "", status = "All" }) => {
      const token = localStorage.getItem("token");
      let url = `http://localhost:3000/api/user/tasks?`;
  
      const params = new URLSearchParams();
      if (title) params.append("title", title);
      if (status && status !== "All") params.append("status", status);
  
      url += params.toString();
  
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
  
      const data = await response.json();
  
      return data?.map((task) => ({
        id: task?._id,
        title: task?.title,
        description: task?.description,
        date: task?.date,
        status: task?.status,
      }));
    }
  );
  

const taskSlice = createSlice({
  name: "Task",
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // ✅ FETCH TASKS
      .addCase(fetchTodo.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ✅ ADD TASK
      .addCase(addTaskAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTaskAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks.push(action.payload);
      })
      .addCase(addTaskAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // EDIT TASK
      .addCase(editTaskAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(editTaskAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        );
      })
      .addCase(editTaskAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // DELETE TASK
      .addCase(deleteTaskAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteTaskAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      })
      .addCase(deleteTaskAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      }).addCase(filterTasksAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(filterTasksAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(filterTasksAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});


export const { setStatusFilter } = taskSlice.actions;
export default taskSlice.reducer;



