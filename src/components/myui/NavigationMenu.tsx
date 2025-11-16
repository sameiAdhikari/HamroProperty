"use client";
import { NavigationMenuProps } from "@/types/types";
import {
  MdOutlineKeyboardArrowDown,
  MdOutlineKeyboardArrowUp,
} from "react-icons/md";
import { Button } from "../ui/button";

let timeOut: NodeJS.Timeout;
function NavigationMenu({
  menu,
  setIsOpen,
  isopen,
}: {
  menu: NavigationMenuProps;
  setIsOpen: React.Dispatch<React.SetStateAction<string | null>>;
  isopen: string | null;
}): React.JSX.Element {
  const mouseEnter = (menu: NavigationMenuProps) => {
    clearTimeout(timeOut);
    const name = menu.name.trim();
    setIsOpen(name);
  };
  const mouseLeave = () => {
    timeOut = setTimeout(() => {
      setIsOpen(null);
    }, 150);
  };
  return (
    <div
      className="relative flex flex-col justify-center "
      key={menu.name}
      onMouseEnter={() => mouseEnter(menu)}
      onMouseLeave={() => mouseLeave()}
    >
      <div className="w-full flex items-center justify-start ">
        <Button
          variant={"ghost"}
          className={`text-[17px] px-0 cursor-pointer hover:bg-transparent after:content-['']  after:absolute after:bottom-0 after:left-0  after:h-[2px] after:bg-black hover:after:w-full ${
            isopen === menu.name ? "after:scale-x-100" : "after:scale-x-0"
          } capitalize after:origin-bottom-left after:transition-transform after:duration-300`}
        >
          {menu.name}
        </Button>

        {menu.subTitles &&
          menu.subTitles.length > 0 &&
          (isopen !== menu.name ? (
            <MdOutlineKeyboardArrowDown className="text-2xl" />
          ) : (
            // <TiArrowSortedDown className="" />
            <MdOutlineKeyboardArrowUp className="text-2xl" />
            // <TiArrowSortedUp className="" />
          ))}
      </div>
      {menu.subTitles && menu.subTitles.length > 0 && (
        <div
          className={`absolute top-full z-999 mt-3 left-0 bg-white  rounded-[5px] flex-col items-start border border-gray-300 shadow-md p-2 ${
            isopen === menu.name ? "flex" : "hidden"
          } `}
        >
          {menu.subTitles.map((title) => (
            <Button
              key={title}
              variant={"ghost"}
              className="w-full flex justify-start items-center cursor-pointer capitalize text-[15px] py-1 hover:bg-real-estate-accent
               hover:text-stone-50"
            >
              {title}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export default NavigationMenu;
