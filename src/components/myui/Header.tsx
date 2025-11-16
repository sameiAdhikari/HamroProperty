"use client";
import Image from "next/image";
import { Button } from "../ui/button";

import { menus } from "@/constant/constant";
import {
  updateSearchQuery,
  updateSearchQueryOptions,
} from "@/lib/features/realEstateSlices";
import { RootState } from "@/lib/store";
import { usePathname, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { MdOutlineSearch } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import NavigationMenu from "./NavigationMenu";

function Header() {
  const pathName = usePathname();
  const dispatch = useDispatch();
  const router = useRouter();
  const [isFocus, setIsFocus] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const currentpage = useSelector(
    (store: RootState) => store.pageNavigation.currentPage
  );
  const queryOptions = useSelector(
    (store: RootState) => store.propertySearch.searchQueryOptions
  );
  const [isopen, setIsOpen] = useState<string | null>(null);
  const [tempSelected, setTempSelected] = useState<string>(queryOptions);

  const searchQuery = useSelector(
    (store: RootState) => store.propertySearch.searchQuery
  );
  const inputChangeRef = useRef<number | null>(null);
  const [tempValue, setTempValue] = useState<string>(searchQuery);

  // Handle select option change
  const handleSelectOptionsChange = (value: string) => {
    setTempSelected(value);
  };

  // Handle input change with debounce(timeout setting for waiting user to stop typing)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.currentTarget.value;
    setTempValue(value);
    // if (inputChangeRef.current) {
    //   clearTimeout(inputChangeRef.current);
    // }
    // inputChangeRef.current = window.setTimeout(() => {
    //   dispatch(updateSearchQuery(value));
    //   dispatch(updateSearchQueryOptions(tempSelected));
    // }, 400);
  };
  //perform an action to check if a key is enter
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (tempSelected && tempValue === "") {
        setIsFocus(true);
        inputRef?.current?.focus();
        // dispatch(updateSearchQuery(""));
        // dispatch(updateSearchQueryOptions("all"));
      } else {
        setIsFocus(false);
        dispatch(updateSearchQuery(tempValue));
        dispatch(updateSearchQueryOptions(tempSelected));
        router.push("/");
      }
    }
    if (e.key === "Backspace") {
      // console.log("hello");
      if (inputChangeRef.current) clearTimeout(inputChangeRef.current);
      inputChangeRef.current = window.setTimeout(() => {
        dispatch(updateSearchQuery(tempValue));
        dispatch(updateSearchQueryOptions(tempSelected));
      }, 200);
    }
  };

  // Handle search button click
  const handleClick = () => {
    if (tempSelected && tempValue === "") {
      setIsFocus(true);
      inputRef?.current?.focus();
    } else {
      setIsFocus(false);
      dispatch(updateSearchQuery(tempValue));
      dispatch(updateSearchQueryOptions(tempSelected));
      router.push("/");
    }
  };

  return (
    // <div
    //   className={`${
    //     pathName !== "/" && pathName !== "/properties" ? "hidden" : "sticky"
    //   } top-0 left-0 w-full z-9999`}
    // >
    <div className={`sticky top-0 left-0 w-full z-9999`}>
      <header className="flex justify-between items-center w-full h-15 px-10 bg-real-estate-dark">
        <div>
          <Image
            src="/logo.png"
            alt="Logo"
            width={64}
            height={10}
            className="border-1 border-red-500"
          />
        </div>
        <div className="min-w-[60%] h-10 rounded-[10px] flex items-center justify-between bg-stone-50 z-9999 ">
          <Select onValueChange={(e) => handleSelectOptionsChange(e)}>
            <SelectTrigger className="min-w-[70px] max-w-[70px] h-12 pr-1 text-stone-800 font-semibold py-5 border-none rounded-tr-[0px] rounded-br-[0px]  bg-real-estate-accent focus-visible:ring-0 focus-visible:border-0 cursor-pointer">
              <SelectValue placeholder="All" className="text-stone-800" />
            </SelectTrigger>
            <SelectContent className="z-9999">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="rent">For Rent</SelectItem>
              <SelectItem value="sale">For Sale</SelectItem>
            </SelectContent>
          </Select>
          <Input
            type="text"
            placeholder="City, Address, or Zip Code"
            value={tempValue}
            ref={inputRef}
            onChange={(e) => handleInputChange(e)}
            onKeyDown={(e) => handleKeyDown(e)}
            className={` rounded-none font-semibold shadow-none bg-stone-50 h-full ${
              isFocus
                ? "border-3 border-chart-2 outline outline-chart-1 "
                : "border-none outline-none"
            }`}
          />
          <MdOutlineSearch
            onClick={handleClick}
            className="h-[40px] w-12 p-1 rounded-tr-[9px] rounded-br-[9px] text-4xl cursor-pointer bg-chart-2  text-white hover:bg-chart-2/80 "
          />
        </div>
        <div className="flex gap-4">
          <Button
            variant="outline"
            size="sm"
            className=" border-none pb-[2px] text-[16px] px-6 rounded-full cursor-pointer hover:bg-real-estate-accent hover:text-white"
          >
            Sign In
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-white  border-none pb-[2px] text-[16px] px-6 rounded-full cursor-pointer bg-chart-2 hover:bg-chart-2/80 hover:text-white"
          >
            Sign Up
          </Button>
        </div>
      </header>
      <header className=" w-full h-12 px-10 flex justify-between items-center bg-white shadow-md">
        <div className="h-full flex items-center justify-between gap-5">
          {menus.map((menu) => (
            <NavigationMenu
              menu={menu}
              key={menu.name}
              setIsOpen={setIsOpen}
              isopen={isopen}
            />
          ))}
        </div>
      </header>
    </div>
  );
}

export default Header;
