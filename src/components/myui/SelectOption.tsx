"use client";
import {
  updatePriceRange,
  updatePropertyType,
} from "@/lib/features/realEstateSlices";
import { RootState } from "@/lib/store";
import { PropertyTypesType } from "@/types/types";
import { useDispatch, useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function SelectOption({
  title,
  options,
}: {
  title: string;
  options: PropertyTypesType[];
}) {
  const dispatch = useDispatch();
  const propertySearchFilterStore = useSelector(
    (stores: RootState) => stores.propertySearch
  );
  const fixedTitle = title.toLocaleLowerCase().split(" ").join("");

  return (
    <div>
      <label htmlFor={fixedTitle} className="capitalize font-semibold">
        {title}
      </label>
      <select
        id={fixedTitle}
        value={
          fixedTitle === "propertytype"
            ? propertySearchFilterStore.propertyType
            : fixedTitle === "pricerange"
            ? propertySearchFilterStore.priceRange
            : ""
        }
        className="w-full bg-stone-300 text-stone-950 py-1 px-2 h-[38px] rounded-[5px] border-none outline-none cursor-pointer"
        onChange={(e) => {
          if (fixedTitle === "propertytype") {
            dispatch(updatePropertyType(e.target.value));
          }
          if (fixedTitle === "pricerange") {
            dispatch(updatePriceRange(e.target.value));
          }
        }}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="hover:bg-chart-2"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectOption;

// export function SelectOptionShadcn() {
//   return (
//     <Select>
//       <SelectTrigger className=" w-full bg-stone-300 text-stone-950 py-1 px-2 h-[38px] rounded-[5px] border-none outline-none cursor-pointer ">
//         <SelectValue placeholder="Theme" />
//       </SelectTrigger>
//       <SelectContent>
//         <SelectItem value="light">Light</SelectItem>
//         <SelectItem value="dark">Dark</SelectItem>
//         <SelectItem value="system">System</SelectItem>
//       </SelectContent>
//     </Select>
//   );
// }
