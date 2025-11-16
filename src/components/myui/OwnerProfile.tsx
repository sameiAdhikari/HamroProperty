"use client";
import { properties } from "@/constant/data";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { BiArrowBack } from "react-icons/bi";

function OwnerProfile() {
  const router = useRouter();
  // send a fetch request to the server to find out how many properties are listed by this owner as well as send fetch request to the server to find out the name, avatar(image) of owner
  const user = {
    userName: "nishant khadka",
    avatar: "https://image1.jpg", // cannot change the dommy image path right, if i do i need to mention it into nextjs config file
  };
  return (
    <div className="bg-black/5 px-10 py-2 ">
      <div
        onClick={() => router.back()}
        className="flex items-center justify-center gap-2  rounded-md w-28 py-[3px] px-2 cursor-pointer  hover:bg-black/10 capitalize font-medium"
      >
        <BiArrowBack className="text-2xl" />
        <p>go back</p>
      </div>
      <div className="flex items-center gap-5 py-3 px-5">
        <Image
          width={50}
          height={50}
          alt="property owner image"
          src={
            "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?_gl=1*jvs3c0*_ga*NTQ4NjY4MDk0LjE3NTg4MjkzODY.*_ga_8JE65Q40S6*czE3NjI4OTE1MjUkbzMkZzEkdDE3NjI4OTE1NTEkajM0JGwwJGgw"
          }
          className="w-25 h-25 rounded-full"
        />
        <div>
          <h2 className="capitalize text-3xl font-semibold">
            {" "}
            {user.userName}{" "}
          </h2>
          <span className="text-lg text-chart-2 font-semibold">
            2 properties listed
          </span>
        </div>
      </div>
    </div>
  );
}

export default OwnerProfile;
