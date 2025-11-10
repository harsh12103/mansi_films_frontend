// 
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchMedia = createAsyncThunk("gallery/fetchMedia", async () => {
  const res = await fetch("https://mansi-films-backend.onrender.com/api/media");
  const data = await res.json();
  return data;
});

const gallerySlice = createSlice({
  name: "gallery",
  initialState: {
    media: [],
    status: "idle",
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMedia.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchMedia.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.media = action.payload;
      })
      .addCase(fetchMedia.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default gallerySlice.reducer;
