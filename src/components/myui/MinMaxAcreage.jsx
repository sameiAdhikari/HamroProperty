"use client";

import {
  updateMaxAcreage,
  updateMinAcreage,
} from "@/lib/features/realEstateSlices";
import { useDispatch, useSelector } from "react-redux";

function MinMaxAcreage() {
  const dispatch = useDispatch();
  const minAcreage = useSelector((store) => store.propertySearch.minAcreage);
  const maxAcreage = useSelector((store) => store.propertySearch.maxAcreage);
  return (
    <>
      <div>
        <label htmlFor="minAcreage" className="font-semibold">
          Min Acreage
        </label>
        <div className="flex items-center justify-start gap-4  bg-stone-300  px-2 rounded-[5px] ">
          <input
            type="text"
            id="minAcreage"
            placeholder="0.5"
            className="text-stone-950 font-medium bg-transparent focus:outline-none w-full h-[38px] placeholder:text-stone-950 placeholder:italic placeholder:text-[14px] placeholder:font-normal"
            value={minAcreage}
            onChange={(e) => {
              const value = e.target.value;
              const numberPattern = value.replace(/[^0-9.]/g, "");
              dispatch(updateMinAcreage(numberPattern));
            }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="maxAcreage" className="font-semibold">
          Max Acreage
        </label>
        <div className="flex items-center justify-start gap-4  bg-stone-300  px-2 rounded-[5px] ">
          <input
            type="text"
            id="maxAcreage"
            placeholder="100"
            className="text-stone-950 font-medium bg-transparent focus:outline-none w-full h-[38px] placeholder:text-stone-950 placeholder:italic placeholder:text-[14px] placeholder:font-normal"
            value={maxAcreage}
            onChange={(e) => {
              const value = e.target.value;
              const numberPattern = value.replace(/[^0-9.]/g, "");
              dispatch(updateMaxAcreage(numberPattern));
            }}
          />
        </div>
      </div>
    </>
  );
}

export default MinMaxAcreage;
