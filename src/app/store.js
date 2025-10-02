import { configureStore } from "@reduxjs/toolkit";
import { studentsSlice } from "../features/students/studentsSlice";
import { schoolSlice } from "../features/school/schoolSlice";

const store = configureStore({
  reducer: {
    students: studentsSlice.reducer,
    school: schoolSlice.reducer,
  },
});

export default store;
