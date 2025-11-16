"use client";
import Link from "next/link";
import { useState } from "react";
import { MdLocationOff, MdLocationOn } from "react-icons/md";
import { Button } from "../ui/button";
import { getCurrentLocation } from "@/lib/helper";

function SearchPropertyInput() {
  const [inputValue, setInputValue] = useState("");
  const handleCurrentLocation = async () => {
    const { lat, lng } = await getCurrentLocation();
  };
  return (
    <div>
      <label htmlFor="location" className="font-semibold">
        Location
      </label>
      <div className="flex items-center justify-start gap-4  bg-stone-300 py-1 px-2 rounded-[5px] ">
        <MdLocationOn className="text-stone-950 text-3xl" />
        <input
          type="text"
          id="location"
          placeholder="City, Address, or Zip Code "
          className="text-stone-950 font-medium bg-transparent focus:outline-none w-full placeholder:text-stone-950 placeholder:italic placeholder:text-[14px] placeholder:font-normal"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </div>
      <div className="mt-2">
        <div className="inline-flex items-center gap-2 cursor-pointer text-chart-2 hover:text-chart-1">
          <MdLocationOff className="text-2xl" />
          <button
            className="underline text-[14px]"
            onClick={() => handleCurrentLocation()}
          >
            Use My Current Location
          </button>
        </div>
      </div>
    </div>
  );
}

export default SearchPropertyInput;
