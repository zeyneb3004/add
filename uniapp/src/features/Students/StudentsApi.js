import { createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../libs/Api";

export const getStudents = createAsyncThunk(
  "students/getStudents",
  async (_, { isRejectedWithValue }) => {
    try {
      const response = await API.get("students");
      console.log("START RESPONSE");
      console.log("response.data");
      console.log("END RESPONSE");
      return response.data;
    } catch (error) {
      let message = "Unknown Error";
      if (error instanceof Error) message = error.message;
      reportError({ message });
      return isRejectedWithValue(message);
    }
  }
);
