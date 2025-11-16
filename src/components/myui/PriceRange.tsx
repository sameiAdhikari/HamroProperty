"use client";
import { maxPriceLimit, minPriceLimit, steps } from "@/constant/constant";
import { updateMaxPrice, updateMinPrice } from "@/lib/features/filterBySlice";
import { updateCurrentPage } from "@/lib/features/pageNavigationSlice";
import { formatNumber } from "@/lib/helper";
import { RootState } from "@/lib/store";
import { format } from "path";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const PriceRange = () => {
  const minInputRef = useRef<HTMLInputElement | null>(null);
  const maxInputRef = useRef<HTMLInputElement>(null);
  const dispatch = useDispatch();
  const minValue = useSelector((store: RootState) => store.filterBy.minPrice);
  const maxValue = useSelector((store: RootState) => store.filterBy.maxPrice);
  const [tempMinValue, setTempMinValue] = useState(10000000);
  const [tempMaxValue, setTempMaxValue] = useState(50000000);

  // Refs for debouncing(delaying to update redux if user change the input value so queckly and )
  const minTimerRef = useRef<number | null>(null);
  const maxTimerRef = useRef<number | null>(null);

  const min = Math.min(tempMinValue, tempMaxValue);
  const max = Math.max(tempMinValue, tempMaxValue);
  const minLimit = minPriceLimit;
  const maxLimit = maxPriceLimit;

  const leftPercent = (min / maxLimit) * 100;
  const rightPercent = (max / maxLimit) * 100;

  // Ensure minValue is always less than or equal to maxValue (but it stop the slider from crossing)
  // if (minValue > maxValue) {
  //   const temp = maxValue;
  //   setMaxValue(minValue);
  //   setMinValue(temp);
  // }

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setTempMinValue(value);
    if (minTimerRef.current) clearTimeout(minTimerRef.current);
    minTimerRef.current = window.setTimeout(() => {
      dispatch(updateMinPrice(value));
      dispatch(updateCurrentPage(1));
    }, 300);
  };

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setTempMaxValue(value);
    if (maxTimerRef.current) clearTimeout(maxTimerRef.current);
    maxTimerRef.current = window.setTimeout(() => {
      dispatch(updateMaxPrice(value));
      dispatch(updateCurrentPage(1));
    }, 300);
  };

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between mb-4 font-semibold">
        <span>
          {/* रू */}
          {/* {minValue.toLocaleString("en-IN")} */}
          {formatNumber(tempMinValue)}
        </span>
        <span>
          {/* रू */}
          {/* {maxValue.toLocaleString("en-IN")} */}
          {formatNumber(tempMaxValue)}
        </span>
      </div>

      <div className="relative w-full">
        <div
          className="absolute w-full h-[7px] bg-chart-2 rounded-2xl z-1"
          style={{
            left: `${leftPercent}%`,
            width: `${rightPercent - leftPercent}%`,
          }}
        />
        {/* Min input */}
        <input
          ref={minInputRef}
          type="range"
          min={minLimit}
          max={maxLimit}
          value={tempMinValue}
          step={steps}
          onChange={handleMinChange}
          className="appearance-none "
        />

        {/* Max input */}
        <input
          ref={maxInputRef}
          type="range"
          min={minLimit}
          max={maxLimit}
          value={tempMaxValue}
          step={steps}
          onChange={handleMaxChange}
          className="appearance-none "
        />
      </div>
    </div>
  );
};

export default PriceRange;
