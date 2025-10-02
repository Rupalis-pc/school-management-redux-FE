import { createSlice } from "@reduxjs/toolkit";

export const schoolSlice = createSlice({
  name: "school",
  initialState: {
    stats: {
      totalStudents: 0,
      averageAttendance: 0,
      averageMarks: 0,
      topStudent: null,
    },
  },
  reducers: {
    updateSchoolStats: (state, action) => {
      state.stats = action.payload;
    },
  },
});

export const { updateSchoolStats } = schoolSlice.actions;

export default schoolSlice.reducer;
