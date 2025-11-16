"use client";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Card } from "../ui/card";
import { CiLocationOn } from "react-icons/ci";
import { Bath, Bed, Ruler } from "lucide-react";
import { Button } from "../ui/button";
import { properties } from "@/constant/data";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

function PropertyContainerByOwner() {
  const router = useRouter();
  const params = useParams();
  const ownerName = decodeURIComponent(String(params.ownerName));
  const propertiesByOwner = properties.filter(
    (property) => property.ownerName === ownerName
  );

  const handleViewDetails = (id: number) => {
    router.push(`/properties/${id}`);
  };

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full mb-5">
      {propertiesByOwner.map((property) => (
        <Card
          className="relative w-full mt-0 pt-0 gap-2 border-black/30 "
          key={property.id}
        >
          <div className="relative aspect-video ">
            <div className="absolute top-3 right-3 flex gap-3 items-center z-1 ">
              <Badge variant={"default"} className="px-3 bg-green-500">
                Varified{" "}
              </Badge>
              <Badge variant={"outline"} className="px-3 bg-white/80">
                {" "}
                Sale{" "}
              </Badge>
            </div>
            <Image
              alt="product images"
              src={property.imageSource?.[0]}
              fill
              className="object-cover rounded-tl-xl rounded-tr-xl "
            />
          </div>
          <div className="px-3 w-full flex flex-col gap-2">
            <h2 className="text-xl font-semibold  ">Farmhouse in Nuwakot</h2>
            <div className="flex items-center gap-2  text-black/70">
              <CiLocationOn className="text-xl" />
              <span>Bidur Municipality, Nuwakot</span>
            </div>
            <div className="text-2xl font-bold ">
              <span className="text-chart-2">NPR</span> 18,00,000
            </div>
            <div className="flex items-center gap-2 text-black/70">
              <span className="flex items-center gap-2 px-2">
                <Ruler /> 2 ropani
              </span>
              <span className="flex items-center gap-2 px-2">
                <Bed /> 2 ropani
              </span>
              <span className="flex items-center gap-2 px-2">
                <Bath /> 2 ropani
              </span>
            </div>
            <Button
              variant={"default"}
              className="bg-chart-2 mb-2 cursor-pointer hover:bg-real-estate-accent hover:text-stone-800 transition-all duration-200"
              onClick={() => handleViewDetails(property.id)}
            >
              View Details
            </Button>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default PropertyContainerByOwner;
