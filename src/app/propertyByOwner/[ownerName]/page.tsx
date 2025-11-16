import OwnerProfile from "@/components/myui/OwnerProfile";
import PropertyContainerByOwner from "@/components/myui/PropertyContainerByOwner";
import Image from "next/image";
import { BiArrowBack } from "react-icons/bi";

function Page() {
  return (
    <div className="min-h-[90dvh]  ">
      <OwnerProfile />
      <div className="px-10 pt-4">
        <h2 className="text-3xl font-semibold mb-4">All Properties</h2>
        <PropertyContainerByOwner />
      </div>
    </div>
  );
}

export default Page;
