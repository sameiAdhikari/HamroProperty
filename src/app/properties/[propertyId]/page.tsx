"use client";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { properties } from "@/constant/data";
import {
  Bath,
  Bed,
  Car,
  CheckCircle2,
  Droplets,
  Fence,
  Home,
  Navigation,
  Ruler,
  Sun,
  Utensils,
  UtilityPole,
} from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { IoLocationOutline } from "react-icons/io5";
import { TbRoad } from "react-icons/tb";
import ReactPlayer from "react-player";

import ContactOwner from "@/components/myui/ContactOwner";
import { PropertyProps } from "@/types/types";

function Page() {
  const params = useParams();
  const router = useRouter();
  const id = params.propertyId;
  const property = properties.filter(
    (property: PropertyProps) => property.id === Number(id)
  )[0];
  const [currentImage, setCurrentImage] = useState(0);
  const propertiesByOwner = properties.filter(
    (el) => property?.ownerName === el.ownerName
  );

  const handleLeftArrow = () => {
    if (currentImage === 0) return;
    setCurrentImage((c) => c - 1);
  };
  const handleRightArrow = () => {
    // debugger;
    if (currentImage === property.imageSource.length - 1) {
      return;
    } else {
      setCurrentImage((c) => c + 1);
    }
  };

  const handleBreadCrumb = (route: string) => {
    router.push(`${route}`);
  };
  return (
    <>
      <section
      // style={{
      //   overflow: "scroll",
      //   scrollbarWidth: "none",
      // }}
      >
        {/* image gallery sections*/}
        <div className="relative w-full h-[90dvh] flex justify-center items-start pt-14 gap-5 bg-gradient-to-b from-stone-50 to-stone-100 ">
          <div className="absolute top-3 left-10 flex items-center gap-1 cursor-pointer underline">
            <span
              className="flex items-center gap-1"
              onClick={() => handleBreadCrumb("/")}
            >
              <Home className="w-5 h-5" /> Home
            </span>
            <span> / </span>
            <span onClick={() => handleBreadCrumb("/properties")}>
              Properties
            </span>
            <span> / </span>
            <span>
              <strong>{property.title}</strong>
            </span>
          </div>
          <div className="relative w-[1200px] h-[90%]  overflow-hidden flex flex-col items-start ">
            <FaArrowLeftLong
              onClick={handleLeftArrow}
              className={`bg-white ${
                currentImage === 0
                  ? "text-black bg-white/80 cursor-not-allowed "
                  : "text-black hover:bg-white/80  cursor-pointer"
              } text-5xl p-2 rounded-3xl  transition-all duration-200 z-1 absolute top-50 left-3 translate-y-1/2 `}
            />
            {/* <Image
              width={1440}
              height={500}
              alt="main images"
              src={property.imageSource[currentImage]}
              className=" w-[100%] h-[100%] rounded-2xl object-cover"
            /> */}
            {/* ---------------------image gallery---------------- */}
            <div className="absolute w-full h-[100%] flex">
              <div
                className=" flex w-full h-full  absolute top-0 transition-all duration-1000 ease-in-out"
                style={{
                  left: `-${currentImage * 100}%`,
                }}
              >
                {property.imageSource.map((src, i) => (
                  <Image
                    width={1200}
                    height={900}
                    alt="image source"
                    src={src}
                    key={i}
                    className={` min-w-full h-full object-cover flex-shrink-0 rounded-2xl`}
                  />
                ))}
              </div>
            </div>
            <FaArrowRightLong
              onClick={handleRightArrow}
              className={`bg-white ${
                currentImage === property.imageSource.length - 1
                  ? "text-black bg-white/80 cursor-not-allowed "
                  : "text-black hover:bg-white/80 cursor-pointer"
              } text-5xl p-2 rounded-3xl  transition-all duration-200  absolute top-50 right-3 translate-y-1/2`}
            />
            <div className="w-full flex items-center justify-center gap-2 absolute bottom-4 left-0 transition-all duration-1500 ">
              {property.imageSource.map((src, i) => (
                <span
                  key={src}
                  className=" inline-block w-4 h-4 rounded-full border border-stone-50"
                  style={{
                    backgroundColor: currentImage === i ? "#fff" : "",
                  }}
                ></span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_30%] gap-5 px-10 py-13">
          {/* ----------------------------------------------------------------------property details section--------------------------- */}
          <div className="min-h-[150dvh] flex flex-col gap-5">
            <div className="flex flex-wrap gap-1">
              {property.verified && (
                <Badge className="bg-green-600 capitalize">
                  {" "}
                  <CheckCircle2 className="h-5 w-5 " />
                  verified{" "}
                </Badge>
              )}
              <Badge variant={"secondary"}>{property.status}</Badge>
              <Badge variant={"outline"} className="bg-chart-2 text-white">
                {property.propertyType}
              </Badge>
              {property.negotiable && (
                <Badge variant={"outline"}>Negotiable</Badge>
              )}
            </div>
            <h1 className="text-5xl font-bold">{property.title}</h1>
            <div className="flex items-center gap-1 text-black/70">
              <IoLocationOutline className="text-xl" />
              <span>{property.location}</span>
            </div>
            <div className="flex gap-4 text-black/70 ">
              <span className="">{property.province}</span>
              <ul className="flex gap-4">
                <li className="before:content-['•'] before:mr-2">
                  {property.district}
                </li>
                <li className="before:content-['•'] before:mr-4">
                  Ward-{property.ward}
                </li>
              </ul>
            </div>
            <div className="bg-black/5 rounded-2xl p-8 flex flex-col gap-2">
              <div className="text-4xl ">
                <span className="text-chart-2 font-medium mr-1">
                  {property.priceUnit}
                </span>
                <span className=" font-bold">{property.price}</span>
              </div>
              {property.negotiable && <span>Price negotiable</span>}
            </div>
            {/* ------------------------- property detials----------------------- */}
            <Card className="px-8">
              <h2 className="font-semibold text-2xl mb-[-10px]">
                Property Details
              </h2>
              <div className="grid grid-cols-3 gap-4 ">
                <div className="flex items-center gap-3">
                  <Home className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Type</span>
                    <span className="capitalize font-semibold">
                      {property.propertyType}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Ruler className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Area</span>
                    <span className="capitalize font-semibold">
                      {property.area}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Bed className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Bedroom</span>
                    <span className="capitalize font-semibold">
                      {property.bedrooms}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Bath className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Bathrooom</span>
                    <span className="capitalize font-semibold">
                      {property.bathrooms}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Car className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Parking</span>
                    <span className="capitalize font-semibold">
                      {property.parkingSpaces}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Navigation className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Facing</span>
                    <span className="capitalize font-semibold">
                      {property.facingDirection}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Utensils className="text-chart-2" />
                  <div className="flex flex-col">
                    <span className="text-black/70">Kitchen</span>
                    <span className="capitalize font-semibold">
                      {property.kitchens}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
            {/* ----------------------propety descriptons------------------------- */}
            <Card className="px-8">
              <h3 className="font-semibold text-2xl mb-[-15px]">Description</h3>
              <p>{property.description}</p>
            </Card>
            {/* --------------- facilities and amenities---------------- */}
            <Card className="px-8">
              <h3 className="font-semibold text-2xl mb-[-15px]">
                Facilities & Amenities
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {property.facilities.map((item) => {
                  return (
                    <div key={item} className="flex items-center gap-1">
                      <span>
                        {item.includes("road") && <TbRoad className="mt-1" />}
                        {item.includes("water") && (
                          <Droplets className="w-4 h-4" />
                        )}
                        {item.includes("electricity") && (
                          <UtilityPole className="w-4 h-4" />
                        )}
                        {item.includes("solar") && <Sun className="w-5 h-5" />}
                        {item.includes("fenced") && (
                          <Fence className="w-4 h-4" />
                        )}
                      </span>
                      <span className="capitalize">{item}</span>
                    </div>
                  );
                })}
              </div>
            </Card>
            {/* ------------additional informations---------- */}
            <Card className="px-8 gap-4">
              <h3 className="font-semibold text-2xl mb-[-10px]">
                Additional Information
              </h3>

              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Building Age</span>
                <span className="font-semibold text-lg">
                  {property?.buildingAge}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Floors</span>
                <span className="font-semibold text-lg">
                  {property?.floors}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Ownership Type</span>
                <span className="font-semibold text-lg">
                  {property?.ownershipType}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Road name</span>
                <span className="font-semibold text-lg">
                  {property?.roadName}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Has Lalpurja</span>
                <span className="font-semibold text-lg">
                  {property?.landOwnershipCertificate ? "Yes" : "No"}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Payment Options</span>
                <span className="font-semibold flex text-lg">
                  {property?.paymentMode.join(", ")}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Road Width</span>
                <span className="font-semibold text-lg">
                  {property?.roadAccessWidth}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Length of Land</span>
                <span className="font-semibold text-lg">
                  {property?.lengthOfLand}
                </span>
              </div>
              <div className="flex items-center justify-between  border-b-1 border-black/30 pb-2">
                <span className="text-black/70">Width of Land</span>
                <span className="font-semibold text-lg">
                  {property?.widthOfLand}
                </span>
              </div>
            </Card>
            <Card className="px-8">
              <h3 className="font-semibold text-2xl mb-[-15px]">
                Nearby Landarks
              </h3>
              <div className="flex items-center gap-2">
                {property.nearbyLandmarks.map((el) => (
                  <Badge variant={"outline"} key={el}>
                    {el}
                  </Badge>
                ))}
              </div>
            </Card>
            <div>
              <iframe
                src={`https://www.google.com/maps?q=${property.latitude},${property.longitude}&hl=en&z=15&output=embed`}
                width={"100%"}
                height="400"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-[10px]"
              ></iframe>
            </div>
          </div>

          {/* -------------------------------------owner informations section--------------------------------------- */}
          <ContactOwner
            property={property}
            propertiesByOwner={propertiesByOwner}
          />
        </div>
        {/* --------------video tour--------------- */}
        <div className="relative flex flex-col items-center justify-center mt-8 bg-stone-100  border-stone-300 rounded-lg shadow-lg p-10">
          {/* Title */}
          <h3 className="text-3xl font-semibold mb-4 text-gray-800 self-start">
            Video Tour
          </h3>

          {/* Video Player or Fallback */}
          {property.videoTour ? (
            <div className="w-[1350px] h-120 rounded-lg overflow-hidden shadow-md">
              <ReactPlayer
                className="rounded-lg"
                width="100%"
                height="100%"
                controls
                // src={property.videoTour}
                src="https://www.youtube.com/watch?v=2v9BwjjJun8&list=RD2v9BwjjJun8&start_radio=1"
              />
            </div>
          ) : (
            <div className="w-full flex items-center justify-center  h-96 bg-gray-200 rounded-lg">
              <p className="text-2xl font-medium text-gray-500 text-center">
                No video available to play
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Page;
