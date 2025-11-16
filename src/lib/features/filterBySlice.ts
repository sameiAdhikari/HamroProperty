import { maxPriceLimit, minPriceLimit } from "@/constant/constant";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface FilterByProps {
  filterByPropertyType: string[];
  furnishedStatus: string[];
  minPrice: number | null;
  maxPrice: number | null;
}

const initailState: FilterByProps = {
  filterByPropertyType: [],
  furnishedStatus: [],
  minPrice: null,
  maxPrice: null,
};
const filterBySlice = createSlice({
  name: "filterBy",
  initialState: initailState,
  reducers: {
    updateFilterByPropertyType: (state, action: PayloadAction<string>) => {
      if (state.filterByPropertyType.length > 0) {
        if (state.filterByPropertyType.includes(action.payload)) {
          state.filterByPropertyType = state.filterByPropertyType.filter(
            (el) => el !== action.payload
          );
        } else {
          state.filterByPropertyType.push(action.payload);
        }
      } else {
        state.filterByPropertyType.push(action.payload);
      }
    },
    updateFurnishedStatus: (state, action: PayloadAction<string>) => {
      if (state.furnishedStatus.length > 0) {
        if (state.furnishedStatus.includes(action.payload)) {
          state.furnishedStatus = state.furnishedStatus.filter(
            (el) => el !== action.payload
          );
        } else {
          state.furnishedStatus.push(action.payload);
        }
      } else {
        state.furnishedStatus.push(action.payload);
      }
    },
    updateMinPrice: (state, action: PayloadAction<number>) => {
      state.minPrice = action.payload;
    },
    updateMaxPrice: (state, action: PayloadAction<number>) => {
      state.maxPrice = action.payload;
    },
  },
});

export const {
  updateFilterByPropertyType,
  updateFurnishedStatus,
  updateMaxPrice,
  updateMinPrice,
} = filterBySlice.actions;
export default filterBySlice.reducer;
