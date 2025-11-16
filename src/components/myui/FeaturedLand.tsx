import Image from "next/image";
import { MdLocationOn } from "react-icons/md";
import { Button } from "../ui/button";
import { IoCameraOutline } from "react-icons/io5";
import ButtonClient from "./ButtonClient";
import DetailsProductButton from "./DetailsProductButton";
import CategoryModelBox from "./CategoryModelBox";

function FeaturedLand() {
  return (
    <div className="w-full pt-7 pb-10 px-10 bg-stone-300/50">
      <div className="flex flex-col items-center justify-center ">
        <h1 className="text-3xl lg:text-4xl font-bold text-real-estate-dark mb-4">
          Featured Land Opportunities
        </h1>
        <p className="text-lg text-muted-foreground max-w-5xl mx-auto text-center">
          Discover hand-picked premium properties from our extensive database.
          Each listing is verified and includes detailed information to help you
          make informed decisions.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-8 mt-10">
        <CategoryModelBox category="agriculture" />
        <CategoryModelBox category="commercial" />
        <CategoryModelBox category="residential" />
        <CategoryModelBox category="residential" />
        <CategoryModelBox category="agriculture" />
        <CategoryModelBox category="commercial" />
        <CategoryModelBox category="agriculture" />
        <CategoryModelBox category="residential" />
        <CategoryModelBox category="commercial" />
        <CategoryModelBox category="commercial" />
        <CategoryModelBox category="agriculture" />
        <CategoryModelBox category="residential" />
        <CategoryModelBox category="agriculture" />
        <CategoryModelBox category="residential" />
        <CategoryModelBox category="commercial" />
      </div>
      <div className="w-full flex items-center justify-center py-5 mt-5">
        <ButtonClient>view all property</ButtonClient>
      </div>
    </div>
  );
}

export default FeaturedLand;
