import { PropertyProps } from "@/types/types";
import { Calendar, Eye } from "lucide-react";
import { RiAccountCircleLine } from "react-icons/ri";
import { Card } from "../ui/card";
import CallOwnerButtonWithForm from "./CallOwnerButtonWithForm";
import ScheduleVisit from "./ScheduleVisit";
import PropertyCountButton from "./PropertyCountButton";

function ContactOwner({
  property,
  propertiesByOwner,
}: {
  property: PropertyProps;
  propertiesByOwner: any;
}) {
  return (
    <div className=" sticky top-29 self-start">
      <Card className="px-5  flex flex-col gap-4">
        <h2 className="text-3xl font-semibold"> Contact Owner </h2>
        <div className="flex gap-3 items-center mb-2 bg-black/5 p-3 rounded-lg">
          <div className="  ">
            {property.ownerImage ? (
              <img
                src="https://images.pexels.com/photos/163046/welcome-to-our-home-welcome-tablet-an-array-of-163046.jpeg?_gl=1*1z9p9l*_ga*NTQ4NjY4MDk0LjE3NTg4MjkzODY.*_ga_8JE65Q40S6*czE3NjI1OTMxMjkkbzIkZzEkdDE3NjI1OTMxNjkkajIwJGwwJGgw"
                className="w-20 h-20 rounded-full"
              />
            ) : (
              <RiAccountCircleLine className="text-[75px]" />
            )}
          </div>
          <div className="flex flex-col">
            <span className="capitalize font-medium text-2xl ">
              {property?.ownerName}
            </span>
            <PropertyCountButton
              property={property}
              totalPropertiesByOwner={propertiesByOwner?.length}
            />
          </div>
        </div>
        <CallOwnerButtonWithForm />
        <ScheduleVisit />
        {/* seperator line */}
        <div className="h-0.25 bg-ring my-4"></div>
        <div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-text-muted">
              {" "}
              <Eye className="w-4 h-4  capitalize " /> Views
            </span>
            <span className="font-semibold"> {property?.views} </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-text-muted">
              {" "}
              <Calendar className="w-4 h-4  capitalize" /> Listed
            </span>
            <span className="font-semibold">
              {" "}
              {property.createdAt.slice(0, 10).replace(/-/g, "/")}{" "}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-text-muted">
              {" "}
              <Calendar className="w-4 h-4  capitalize" /> Updated
            </span>
            <span className="font-semibold">
              {" "}
              {property.updatedAt.slice(0, 10).replace(/-/g, "/")}{" "}
            </span>
          </div>
        </div>

        <div className="h-0.25 bg-ring my-4"></div>

        <div>
          <h3 className="font-semibold capitalize">owner Details</h3>
          <div className="flex items-center justify-between">
            <span className="text-text-muted capitalize">Owner Type</span>
            <span className="capitalize font-semibold">
              {property?.ownerType}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-muted capitalize">category</span>
            <span className="capitalize font-semibold">
              {property?.category}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default ContactOwner;
