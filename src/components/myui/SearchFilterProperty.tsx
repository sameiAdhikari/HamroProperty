"use client";
import { priceRanges, propertyTypes } from "@/constant/constant";
import { Button } from "../ui/button";
import MinMaxAcreage from "./MinMaxAcreage";
import SearchPropertyInput from "./SearchPropertyInput";
import SelectOption from "./SelectOption";

function SearchFilterProperty() {
  //   this funtion is going to handle searching property and dispay the product on the bases of the filter/ and all the filter updates are store into redux state(realEstateSlice.ts)
  const handleSearchProperty = () => {
    const promptValue = prompt("Area you sure?");
  };
  return (
    <>
      <div className="grid grid-cols-[50%_1fr_1fr] gap-5">
        <SearchPropertyInput />
        <SelectOption title="Price Range" options={priceRanges} />
        <SelectOption title="Property Type" options={propertyTypes} />
      </div>
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-5 my-4">
        <MinMaxAcreage />
        <div>
          <Button
            className=" w-full mt-6 bg-chart-2 text-white h-[38px] rounded-[5px] border-none outline-none cursor-pointer hover:bg-real-estate-accent"
            onClick={() => handleSearchProperty()}
          >
            Search
          </Button>
        </div>
      </div>
    </>
  );
}

export default SearchFilterProperty;
