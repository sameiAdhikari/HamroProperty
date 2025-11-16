import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentPage: 1,
  itemsPerPage: 6,
};

const pageNavigationSlice = createSlice({
  name: "pageNavigation",
  initialState: initialState,
  reducers: {
    updateCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  },
});
export const { updateCurrentPage } = pageNavigationSlice.actions;
export default pageNavigationSlice.reducer;
