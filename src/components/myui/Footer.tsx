"use client";
import {
  brandName,
  companyAddress,
  companyEmail,
  companyMobileNumber,
} from "@/constant/constant";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaPhoneVolume } from "react-icons/fa6";
import { IoLocationOutline, IoLogoTwitter } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";
import { RiTiktokLine } from "react-icons/ri";
import NewsLetter from "./NewsLetter";
import { usePathname } from "next/navigation";

function Footer() {
  const pathName = usePathname();
  return (
    // <footer
    //   className={`${
    //     pathName !== "/" && pathName !== "/properties" ? "hidden" : "block"
    //   } w-full  bg-real-estate-dark text-stone-100 shadow-md p-10 pb-5`}
    // >
    <footer
      className={` w-full  bg-real-estate-dark text-stone-100 shadow-md p-10 pb-5`}
    >
      <div className="w-full flex justify-between text-white/80 ">
        <div className="max-w-[22%] text-center flex flex-col items-center">
          <div className="flex items-start justify-start gap-2 mb-2">
            <IoLocationOutline className="text-real-estate-accent text-[2.7rem]" />
            <span className="capitalize text-3xl font-bold text-white">
              {brandName}
            </span>
          </div>
          <p className="py-4">
            Your trusted partner in land transactions. We connect buyers and
            sellers across the nation with premium land opportunities.
          </p>
          <div className="w-full flex items-center justify-center gap-10 mt-5">
            <FaFacebookF className="w-10 h-10 hover:bg-white/10 p-2 transition-all duration-200 rounded-md text-2xl hover:text-real-estate-accent cursor-pointer" />
            <IoLogoTwitter className="w-10 h-10 hover:bg-white/10 p-2 transition-all duration-200 rounded-md text-2xl hover:text-real-estate-accent cursor-pointer" />
            <FaLinkedinIn className="w-10 h-10 hover:bg-white/10 p-2 transition-all duration-200 rounded-md text-2xl hover:text-real-estate-accent cursor-pointer" />
            <RiTiktokLine className="w-10 h-10 hover:bg-white/10 p-2 transition-all duration-200 rounded-md text-2xl hover:text-real-estate-accent cursor-pointer" />
          </div>
        </div>
        <div className="flex flex-col items-start justify-start gap-8">
          <h2 className="mt-1 text-2xl font-medium text-white capitalize">
            quick links
          </h2>
          <div className=" flex flex-col gap-2.5">
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              browse properties
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              sell your land
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              market reports
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              investment guide
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              success stories
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-start justify-start gap-8">
          <h2 className="mt-1 text-2xl font-medium text-white capitalize">
            support
          </h2>
          <div className=" flex flex-col gap-2.5">
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              help center
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              contact us
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              FAQ
            </Link>
            <Link href={""} className=" hover:text-real-estate-accent">
              Terms of Service
            </Link>
            <Link
              href={""}
              className="capitalize hover:text-real-estate-accent"
            >
              privacy policy
            </Link>
          </div>
        </div>
        <div className="min-w-[27%] flex flex-col items-start justify-start gap-8 ">
          <h2 className="mt-1 text-2xl font-medium text-white capitalize">
            stay connected
          </h2>
          <div className="w-full flex flex-col gap-2.5">
            <p className="flex items-center justify-start gap-4">
              <FaPhoneVolume className=" text-xl font-semibold text-real-estate-accent" />
              <span>{companyMobileNumber}</span>
            </p>
            <p className="flex items-center justify-start gap-4">
              <MdOutlineEmail className=" text-xl font-semibold text-real-estate-accent" />
              <span>{companyEmail}</span>
            </p>
            <p className="flex items-center justify-start gap-4">
              <IoLocationOutline className=" text-xl font-semibold text-real-estate-accent" />
              <span className="capitalize">{companyAddress}</span>
            </p>
            <div className="w-full ">
              <h3 className="text-xl font-semibold text-white capitalize">
                newsletter
              </h3>
              <p className="my-3">
                Get the latest land deals and market insights.
              </p>
              <NewsLetter />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex items-center justify-between text-white/50 pt-7 border-t border-white/50">
        <span>&copy; 2024 Hamro Property. All rights reserved.</span>
        <div className="flex gap-5">
          <Link href={"/"} className="capitalize hover:text-real-estate-accent">
            accessibility
          </Link>
          <Link href={"/"} className="capitalize hover:text-real-estate-accent">
            sitemap
          </Link>
          <Link href={"/"} className="capitalize hover:text-real-estate-accent">
            cookie policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
