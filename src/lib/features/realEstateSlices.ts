import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  propertyType: "all",
  priceRange: "all",
  minAcreage: "",
  maxAcreage: "",
  searchQuery: "",
  searchQueryOptions: "all",
};
const propertySearchFilterSlice = createSlice({
  name: "propertySearchFilter",
  initialState: initialState,
  reducers: {
    updatePropertyType: (state, action) => {
      state.propertyType = action.payload;
    },
    updatePriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    updateMinAcreage: (state, action) => {
      state.minAcreage = action.payload;
    },
    updateMaxAcreage: (state, action) => {
      state.maxAcreage = action.payload;
    },
    updateSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    updateSearchQueryOptions: (state, action) => {
      state.searchQueryOptions = action.payload;
    },
  },
});

export const {
  updatePropertyType,
  updatePriceRange,
  updateMinAcreage,
  updateMaxAcreage,
  updateSearchQuery,
  updateSearchQueryOptions,
} = propertySearchFilterSlice.actions;
export default propertySearchFilterSlice.reducer;
