import { brandName } from "@/constant/constant";
import { FaRegHandshake } from "react-icons/fa";
import { GoCodeReview } from "react-icons/go";
import { IoCameraOutline } from "react-icons/io5";
import { MdCamera, MdLocationOn, MdSearch } from "react-icons/md";
import { SlLike } from "react-icons/sl";
import ButtonClient from "./ButtonClient";

function HowItWorks() {
  return (
    <section className="flex flex-col justify-center items-center px-10 my-15">
      <h1 className="capitalize text-3xl lg:text-4xl font-bold text-real-estate-dark mb-4">
        how <span>{brandName}</span> works
      </h1>
      <p className="text-xl text-stone-950/70 text-center">
        Whether you're buying or selling land, our platform makes the process
        simple, <br /> transparent, and secure for everyone involved.
      </p>
      <div className="w-full grid grid-cols-2 gap-15 my-10">
        {/* ---------------------for land buyers------------------- */}
        <div className="flex flex-col items-center">
          <div className="mb-7">
            <h1 className="font-semibold text-3xl text-chart-2 text-center w-full capitalize">
              for land buyers
            </h1>
            <p className="text-stone-950/70 text-center w-full">
              Find your perfect property in three simple steps
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="w-[100%]  flex items-center px-4 gap-5 h-30  rounded-tr-[5px] rounded-br-[5px] border border-stone-950/50 relative before:content-[''] before:absolute before:left-[-6px] before:top-[-1] before:w-[6px] before:h-30 before:rounded-tl-full before:rounded-bl-full before:bg-chart-2  ">
              <div className="h-full flex items-center justify-center">
                <p className="flex items-center justify-center rounded-full bg-chart-2 text-stone-50 p-2 ">
                  <MdSearch className="text-4xl" />
                </p>
              </div>
              <div>
                <div className="flex gap-3 mb-[5px]">
                  <p className="py-[1px] h-6 px-[10px] rounded-[5px] bg-real-estate-accent/20 text-real-estate-accent text-sm font-semibold">
                    Step-1
                  </p>
                  <h3 className="font-semibold text-xl capitalize">
                    search & filter
                  </h3>
                </div>
                <p className="text-stone-950/70">
                  Use our advanced search to find land that matches your
                  criteria. Filter by location, price, size, and property type.
                </p>
              </div>
            </div>
            <div className="w-[100%] flex items-center px-4 gap-5 h-30  rounded-tr-[5px] rounded-br-[5px] border border-stone-950/50 relative before:content-[''] before:absolute before:left-[-6px] before:top-[-1] before:w-[6px] before:h-30 before:rounded-tl-full before:rounded-bl-full before:bg-chart-2  ">
              <div className="h-full flex items-center justify-center">
                <p className="flex items-center justify-center rounded-full bg-chart-2 text-stone-50 p-2 ">
                  {/* <MdSearch className="text-4xl" /> */}
                  <GoCodeReview className="text-4xl " />
                </p>
              </div>
              <div>
                <div className="flex gap-3 mb-[5px]">
                  <p className="py-[1px] px-[10px] h-6 rounded-[5px] bg-real-estate-accent/20 text-real-estate-accent text-sm font-semibold">
                    Step-2
                  </p>
                  <h3 className="font-semibold text-xl capitalize">
                    review details
                  </h3>
                </div>
                <p className="text-stone-950/70">
                  Access detailed property information, photos, surveys, and
                  legal documents. Schedule virtual or in-person tours.
                </p>
              </div>
            </div>
            <div className="w-[100%] flex items-center px-4 gap-5 h-30  rounded-tr-[5px] rounded-br-[5px] border border-stone-950/50 relative before:content-[''] before:absolute before:left-[-6px] before:top-[-1] before:w-[6px] before:h-30 before:rounded-tl-full before:rounded-bl-full before:bg-chart-2  ">
              <div className="h-full flex items-center justify-center">
                <p className="flex items-center justify-center rounded-full bg-chart-2 text-stone-50 p-2 ">
                  <FaRegHandshake className="text-4xl" />
                </p>
              </div>
              <div>
                <div className="flex gap-3 mb-[5px]">
                  <p className="py-[1px] px-[10px] h-6 rounded-[5px] bg-real-estate-accent/20 text-real-estate-accent text-sm font-semibold">
                    Step-3
                  </p>
                  <h3 className="font-semibold text-xl capitalize">
                    make your offer{" "}
                  </h3>
                </div>
                <p className="text-stone-950/70">
                  Connect directly with sellers, negotiate terms, and complete
                  your purchase with confidence through our secure platform.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <ButtonClient className=" bg-chart-2 text-stone-50  hover:bg-real-estate-secondary">
              start searching
            </ButtonClient>
          </div>
        </div>
        {/* -----------------------------for land sellers-------------------------- */}
        <div className="flex flex-col items-center">
          <div className="mb-7">
            <h1 className="font-semibold text-3xl text-real-estate-secondary text-center w-full capitalize">
              for land sellers
            </h1>
            <p className="text-stone-950/70 text-center w-full">
              Find your perfect property in three simple steps
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="w-[100%] flex items-center px-4 gap-5 h-30  rounded-tr-[5px] rounded-br-[5px] border border-stone-950/50 relative before:content-[''] before:absolute before:left-[-6px] before:top-[-1] before:w-[6px] before:h-30 before:rounded-tl-full before:rounded-bl-full before:bg-real-estate-secondary  ">
              <div className="h-full flex items-center justify-center">
                <p className="flex items-center justify-center rounded-full bg-real-estate-secondary text-stone-50 p-2 ">
                  <IoCameraOutline className="text-4xl" />
                </p>
              </div>
              <div>
                <div className="flex gap-3 mb-[5px]">
                  <p className="py-[1px] px-[10px] h-6 rounded-[5px] bg-real-estate-accent/20 text-real-estate-accent text-sm font-semibold">
                    Step-1
                  </p>
                  <h3 className="font-semibold text-xl capitalize">
                    list your property
                  </h3>
                </div>
                <p className="text-stone-950/70">
                  Upload high-quality photos, detailed descriptions, and all
                  relevant property information to create an attractive listing.
                </p>
              </div>
            </div>
            <div className="w-[100%] flex items-center px-4 gap-5 h-30  rounded-tr-[5px] rounded-br-[5px] border border-stone-950/50 relative before:content-[''] before:absolute before:left-[-6px] before:top-[-1] before:w-[6px] before:h-30 before:rounded-tl-full before:rounded-bl-full before:bg-real-estate-secondary  ">
              <div className="h-full flex items-center justify-center">
                <p className="flex items-center justify-center rounded-full bg-real-estate-secondary text-stone-50 p-2 ">
                  <MdLocationOn className="text-4xl " />
                </p>
              </div>
              <div>
                <div className="flex gap-3 mb-[5px]">
                  <p className="py-[1px] px-[10px] h-6 rounded-[5px] bg-real-estate-accent/20 text-real-estate-accent text-sm font-semibold">
                    Step-2
                  </p>
                  <h3 className="font-semibold text-xl capitalize">
                    reach buyers
                  </h3>
                </div>
                <p className="text-stone-950/70">
                  Your property gets maximum exposure to qualified buyers
                  actively searching for land in your area.
                </p>
              </div>
            </div>
            <div className="w-[100%] flex items-center px-4 gap-5 h-30  rounded-tr-[5px] rounded-br-[5px] border border-stone-950/50 relative before:content-[''] before:absolute before:left-[-6px] before:top-[-1] before:w-[6px] before:h-30 before:rounded-tl-full before:rounded-bl-full before:bg-real-estate-secondary  ">
              <div className="h-full flex items-center justify-center">
                <p className="flex items-center justify-center rounded-full bg-real-estate-secondary text-stone-50 p-2 ">
                  <SlLike className="text-4xl" />
                </p>
              </div>
              <div>
                <div className="flex gap-3 mb-[5px]">
                  <p className="py-[1px] px-[10px] h-6 rounded-[5px] bg-real-estate-accent/20 text-real-estate-accent text-sm font-semibold">
                    Step-3
                  </p>
                  <h3 className="font-semibold text-xl capitalize">
                    close the deal
                  </h3>
                </div>
                <p className="text-stone-950/70">
                  Receive offers, negotiate terms, and complete the sale with
                  our streamlined transaction management tools.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <ButtonClient className=" bg-real-estate-secondary text-stone-50">
              list your property
            </ButtonClient>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
