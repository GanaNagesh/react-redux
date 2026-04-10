import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReducer from "./usersSlice";
const rootReducers = combineReducers({ users: userReducer });
export const store = configureStore({
  reducer: rootReducers
});
