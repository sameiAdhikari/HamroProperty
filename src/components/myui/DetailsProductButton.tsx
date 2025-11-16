"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  DotLoader,
  FadeLoader,
  PulseLoader,
  ScaleLoader,
} from "react-spinners";
import { Button } from "../ui/button";
import { PropertyProps } from "@/types/types";

function DetailsProductButton({
  productCategory,
}: {
  productCategory: PropertyProps;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const handleViewDetails = () => {
    setIsLoading(true);
    router.push(`/properties/${productCategory.id}`);
  };

  return (
    <>
      <div className="w-full flex justify-between items-center pb-2">
        <Button
          className="w-[48%] bg-chart-2 capitalize cursor-pointer hover:bg-chart-2/90"
          onClick={() => handleViewDetails()}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              {/* <ScaleLoader color="#ffffff" /> */}
              {/* <DotLoader color="#ffffff" /> */}
              {/* <FadeLoader color="#ffffff" width={3} height={3} /> */}
              {/* <PulseLoader color=" rgba(32, 64, 48, 1) " /> */}
              <PulseLoader color=" #ffffff " />
            </span>
          ) : (
            "view details"
          )}
        </Button>
        <Button
          variant={"outline"}
          className="w-[48%] capitalize cursor-pointer hover:bg-real-estate-accent"
        >
          contact seller
        </Button>
      </div>
    </>
  );
}

export default DetailsProductButton;
