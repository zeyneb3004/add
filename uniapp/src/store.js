import { configureStore } from "@reduxjs/toolkit";
import studentsReducer from "./features/Students/StudentsSlice";
//import student_removeReducer from './features/Students/removeSlice'
export const store = configureStore({
  reducer: {
    students: studentsReducer,
    //student_remove:student_removeReducer
  },
});
export const useAppDispatch = () => useDispatch();