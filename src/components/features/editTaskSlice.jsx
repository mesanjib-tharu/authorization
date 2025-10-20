import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const Base_URL = import.meta.env.VITE_API_URL;

export const editTaskAsync = createAsyncThunk(
  "tasks/editTaskAsync",
  async (task) => {
    const response = await fetch(`http://localhost:3000/api/user/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(task),
    });

    if (!response.ok) {
      throw new Error("Failed to update task");
    }

    const data = await response.json();
    return data;
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    tasks: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(editTaskAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(editTaskAsync.fulfilled, (state, action) => {
        state.loading = false;
        // update task in local store
        state.tasks = state.tasks.map((t) =>
          t._id === action.payload._id ? action.payload : t
        );
      })
      .addCase(editTaskAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default taskSlice.reducer;
