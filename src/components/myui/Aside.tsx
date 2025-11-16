"use client";
import {
  updateFilterByPropertyType,
  updateFurnishedStatus,
} from "@/lib/features/filterBySlice";
import { RootState } from "@/lib/store";
import { useSelector } from "react-redux";
import InputFilter from "./InputFilter";
import PriceRange from "./PriceRange";

const propertyType = [
  "apartment",
  "residential",
  "villa",
  "house",
  "land",
  "office",
  "commercial",
  "studio",
];
const furnishStatus = ["fully furnished", "semi-Furnished", "unfurnished"];
function Aside() {
  const store = useSelector((store: RootState) => store.filterBy);
  return (
    <aside className="w-full h-full border-r border-stone-900/20 shadow-2xl">
      <div className="pl-10 py-2">
        <h3 className="capitalize text-lg font-semibold mb-1">property type</h3>
        <ul className="pl-2 flex flex-col gap-0.5">
          {propertyType.map((propType) => (
            <InputFilter
              key={propType}
              propType={propType}
              dispatchFunction={updateFilterByPropertyType}
            />
          ))}
        </ul>
      </div>
      <div className="pl-10 py-2">
        <h3 className="capitalize text-lg font-semibold mb-1">
          furnish status
        </h3>
        <ul className="pl-2 flex flex-col gap-0.5">
          {furnishStatus.map((propType) => (
            <InputFilter
              key={propType}
              propType={propType}
              dispatchFunction={updateFurnishedStatus}
            />
          ))}
        </ul>
      </div>
      <div className="pl-10 pr-4 py-2">
        <h3 className="capitalize text-lg font-semibold mb-3">price range</h3>
        <PriceRange />
      </div>
    </aside>
  );
}

export default Aside;
