import { createSlice } from "@reduxjs/toolkit";
import { getStudents } from "./StudentsApi";

const initialState = {
  students: [],
  isLoading: false,
  error: null,
};

export const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getStudents.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getStudents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.students = action.payload;
      })
      .addCase(getStudents.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});
export const{ } = studentsSlice.actions;
export default studentsSlice.reducer;