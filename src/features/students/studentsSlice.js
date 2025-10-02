import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const response = await axios.get(
      "https://school-management-redux-be.vercel.app/students"
    );
    console.log(response.data);
    return response.data;
  }
);

export const addStudentAsync = createAsyncThunk(
  "students/postStudents",
  async (newStudent) => {
    const response = await axios.post(
      "https://school-management-redux-be.vercel.app/students",
      newStudent
    );
    // console.log(response);
    return response.data;
  }
);

export const updateStudentAsync = createAsyncThunk(
  "students/updateStudent",
  async ({ id, updatedData }) => {
    const response = await axios.put(
      `https://school-management-redux-be.vercel.app/students/${id}`,
      updatedData
    );
    return response.data; // This will be action.payload for builder.addCase
  }
);

export const deleteStudentAsync = createAsyncThunk(
  "students/deleteStudent",
  async (id) => {
    await axios.delete(
      `https://school-management-redux-be.vercel.app/students/${id}`
    );
    return id;
  }
);

export const studentsSlice = createSlice({
  name: "students",
  initialState: {
    students: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchStudents.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchStudents.fulfilled, (state, action) => {
      state.status = "success";
      state.students = action.payload;
    });
    builder.addCase(fetchStudents.rejected, (state, action) => {
      state.status = "error";
      state.error = action.payload.message;
    });
    builder.addCase(addStudentAsync.fulfilled, (state, action) => {
      state.students.push(action.payload);
    });
    builder.addCase(updateStudentAsync.fulfilled, (state, action) => {
      const index = state.students.findIndex(
        (st) => st._id === action.payload._id
      );
      if (index !== -1) {
        state.students[index] = action.payload; // Replace old student with updated one
      }
    });
    builder.addCase(updateStudentAsync.rejected, (state, action) => {
      state.status = "error";
      state.error = action.error.message;
    });
    builder.addCase(deleteStudentAsync.fulfilled, (state, action) => {
      const id = action.payload;
      state.students = state.students.filter((st) => st._id !== id);
    });
  },
});

export default studentsSlice.reducer;
