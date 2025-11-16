"use client";
import { AppDispatch } from "@/lib/store";
import { useDispatch } from "react-redux";
interface InputFilterProps {
  propType: string;
  dispatchFunction: (value: string) => ReturnType<AppDispatch>;
}

function InputFilter({ propType, dispatchFunction }: InputFilterProps) {
  const dispatch = useDispatch();
  return (
    <li className="flex items-center gap-2" key={propType}>
      <input
        type="checkbox"
        value={`${propType}`}
        className="w-[16px] h-[16px] cursor-pointer"
        onChange={(e) => dispatch(dispatchFunction(e.currentTarget.value))}
      />
      <label className="capitalize">{propType}</label>
    </li>
  );
}

export default InputFilter;
