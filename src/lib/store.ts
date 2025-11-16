import propertySearchFilterSlice from "@/lib/features/realEstateSlices";
import pageNavigationSlice from "@/lib/features/pageNavigationSlice";
import filterBySlice from "@/lib/features/filterBySlice";
import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
  reducer: {
    propertySearch: propertySearchFilterSlice,
    pageNavigation: pageNavigationSlice,
    filterBy: filterBySlice,
  },
});
export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
