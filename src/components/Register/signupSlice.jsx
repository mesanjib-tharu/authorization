import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const Login_URL = import.meta.env.VITE_LOGIN_URL;



const initialState = {
    loading: false,
    error: null,
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
    tc: true
  };

// ⬇️ Thunk accepts user credentials as an argument
export const authsRegister = createAsyncThunk(
    "user/authsRegister",
    async ({ username,email, password,password_confirmation,tc }, thunkAPI) => {
      try {
        // const response = await fetch(Login_URL, {
          const response = await fetch(`http://localhost:3000/api/user/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username,email, password,password_confirmation,tc }), // send login data
        });
  
        if (!response.ok) {
          const errorData = await response.json();
          return thunkAPI.rejectWithValue(errorData.message || "Register failed");
        }
  
        const data = await response.json();
        console.log("dt ",data)
        return data; // This goes to `action.payload`
      } catch (error) {
        return thunkAPI.rejectWithValue(error.message);
      }
    }
  );

const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    registerUser: (state) => {
      state.username = "";
      state.email = "";
      state.password = "";
      state.password_confirmation = "";
      state.rt = true;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(authsRegister.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(authsRegister.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // state.name = action.payload.name;
        // state.email = action.payload.email;
        // state.role = action.payload.role;
        state.token = action.payload.token;
        state.rt = action.payload?.rt;
      })
      .addCase(authsRegister.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  },
});

export const { registerUser } = registerSlice.actions;
export default registerSlice.reducer