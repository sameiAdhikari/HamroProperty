"use client";

import { PropertyProps } from "@/types/types";
import { useRouter } from "next/navigation";

function PropertyCountButton({
  // children,
  property,
  totalPropertiesByOwner,
}: {
  // children: React.ReactNode;
  property: PropertyProps;
  totalPropertiesByOwner: number;
}) {
  const route = useRouter();
  return (
    <button
      className={`text-[18px] text-chart-2 font-medium hover:underline cursor-pointer  `}
      // style={{
      //   pointerEvents: totalPropertiesByOwner > 0 ? "auto" : "none",
      // }}
      onClick={() =>
        route.push(
          `/propertyByOwner/${encodeURIComponent(String(property.ownerName))}`
        )
      }
    >
      {totalPropertiesByOwner} Properties Listed
    </button>
  );
}

export default PropertyCountButton;
