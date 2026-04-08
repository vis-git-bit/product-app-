import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    phone:"",
    password:"",
    name:"",
    loggedIn: false,
}

const authSlice = createSlice({
  name: "auth",
 initialState,
 reducers: {
    login: (state, action) => {
        const { phone, password, name } = action.payload;
        state.phone = phone;
        state.password = password;
        state.name = name;
        state.loggedIn = true;

        // Save the user data to localStorage
        localStorage.setItem("authUser", JSON.stringify({ phone, password, name , loggedIn: true}));
    },
    logout: (state) => {
        state.phone = "";
        state.password = "";
        state.name = "";
        state.loggedIn = false;

        // Remove the user data from localStorage
        localStorage.removeItem("authUser");
    }   
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;