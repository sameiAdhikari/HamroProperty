"use client";
import { Button } from "../ui/button";
interface ClickButtonProps {
  children: React.ReactNode;
  handleClickFunction?: () => void;
  className?: string;
}

function ButtonClient({
  children,
  handleClickFunction,
  className,
}: ClickButtonProps) {
  const handleSearchProperty = () => {
    // const result = prompt("are you sure, looking to view more products ?");
    if (!handleClickFunction) return;
    handleClickFunction();
  };
  return (
    <Button
      variant={"outline"}
      className={`capitalize border border-chart-2 text-chart-2 align-middle hover:text-stone-50 hover:bg-chart-2 cursor-pointer ${className}`}
      onClick={() => handleSearchProperty()}
    >
      {children}
    </Button>
  );
}

export default ButtonClient;
