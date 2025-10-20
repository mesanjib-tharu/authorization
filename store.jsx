import { configureStore } from "@reduxjs/toolkit";
// import {taskSlice} from "./src/components/features/taskSlice";
import taskSlice from "./src/components/features/taskSlice"
import authSlice from "./src/components/login/authSlice";
import registerSlice from "./src/components/Register/signupSlice";


export const store = configureStore({
    reducer:{
        tasks: taskSlice,
        auth: authSlice,
        register: registerSlice,
    }
})
