import { IoCameraOutline } from "react-icons/io5";
import DetailsProductButton from "./DetailsProductButton";
import Image from "next/image";
import { MdLocationOn } from "react-icons/md";
import { PropertyProps } from "@/types/types";
import { formatPrice } from "@/lib/helper";
import { Ruler } from "lucide-react";

function CategoryModelBox({ property }: { property: PropertyProps }) {
  return (
    <div className="relative bg-white rounded-md border border-stone-300 transition-all duration-100 hover:drop-shadow-xl  hover:-translate-y-1">
      <div className="w-full absolute top-3 left-0 flex justify-between items-center text-stone-50 px-5">
        <p
          className={`px-4 pb-[2px] rounded-full capitalize ${
            property.category.toLocaleLowerCase() === "agriculture"
              ? "bg-chart-2"
              : property.category.toLocaleLowerCase() === "commercial"
              ? "bg-real-estate-accent"
              : "bg-real-estate-primary"
          }`}
        >
          {property.category}
        </p>
        <p className=" bg-stone-950/70 rounded-[5px] w-13 h-7 flex items-center justify-center gap-1">
          <IoCameraOutline className="text-[1.3rem]" />
          {property.imageSource.length}
        </p>
      </div>
      <Image
        src={property.imageSource[0]}
        width={460}
        height={350}
        alt="images"
        className="h-[13rem] rounded-tl-md rounded-tr-md"
      />
      <div className=" flex flex-col items-start justify-start gap-2 px-5 pt-3 pb-5">
        <div className="w-full flex items-start justify-between gap-2  h-13">
          <h2 className="text-[17px] font-semibold  ">
            {property.title.length > 60
              ? property.title.slice(0, 65) + "..."
              : property.title}
          </h2>
          <p className="text-text-muted min-w-[23%]">
            {property.createdAt.slice(0, 10)}
          </p>
        </div>
        <div className="w-full flex items-start gap-1 justify-between">
          <p className="flex items-center gap-1 text-stone-950/60 ">
            <MdLocationOn className="text-[24px] text-real-estate-accent" />
            <span className="">{property.location}</span>
          </p>
          <p className="bg-real-estate-accent px-2 rounded-full text-white capitalize min-w-fit">
            {property.furnishedStatus}
          </p>
        </div>
        <p className="text-stone-950/60 text-[0.95rem]">
          {property.description.length > 97
            ? property.description.slice(0, 97) + "..."
            : property.description}
        </p>
        <div className="flex justify-between w-full pb-3">
          <div className="flex gap-2 font-bold text-xl text-chart-2">
            {/* <span className="font-bold">$</span> */}
            <span>{formatPrice(property?.price)}</span>
          </div>
          <div className="flex items-center gap-1">
            {/* <span>
              <img src={"/scale.png"} className="w-10 h-7 rotate-130" />
            </span> */}
            <Ruler className="w-4 h-4" />
            <span>{property?.area} </span>
          </div>
        </div>
        <div className="flex gap-2 pb-2 flex-wrap">
          {property?.facilities.map((feature: string) => (
            <p
              key={feature}
              className="capitalize px-3 text-center text-sm font-medium rounded-full border border-stone-950/20"
            >
              {feature}
            </p>
          ))}
        </div>
        <DetailsProductButton productCategory={property} />
      </div>
    </div>
  );
}

export default CategoryModelBox;
