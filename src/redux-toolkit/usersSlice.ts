import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const initialState = { users: [], isLoading: false };

export const fetchUsers: any = createAsyncThunk("users/getUsers", async () => {
  const response = await fetch(
    "https://6809f20f1f1a52874cde736e.mockapi.io/api/users/users"
  );
  const usersData = await response.json();
  return usersData;
});
export const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    fetchUsersFun: (state, action: any) => {
      console.log("!!!!", action);
      state.users = action.payload;
      state.isLoading = false;
    },
    updateUserLoading: (state, action: any) => {
      state.isLoading = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchUsers.pending, (state, action) => {
      state.isLoading = true;
    });

    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      state.users = action.payload;
      state.isLoading = false;
    });
    builder.addCase(fetchUsers.rejected, (state, action) => {
      state.isLoading = false;
    });
  }
});

// Action creators are generated for each case reducer function
export const { fetchUsersFun, updateUserLoading } = userSlice.actions;

export default userSlice.reducer;
