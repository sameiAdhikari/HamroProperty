"use client";
import { Activity, RefObject, useRef, useState } from "react";
import ButtonClient from "./ButtonClient";
import { regExPatternEmail } from "@/constant/constant";
import { toast } from "react-toastify";

function NewsLetter() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const newsLetterRef = useRef<HTMLInputElement>(null);
  const handleClick = () => {
    if (regExPatternEmail.test(email)) {
      setError(false);
      setEmail("");
      toast.success(
        "thank you for joining us! we will forward promotions and deals"
      );
    } else {
      newsLetterRef?.current?.focus();
    }
  };
  return (
    <div className=" w-full flex justify-between gap-3 mb-10">
      <div className="w-full flex flex-col ">
        <input
          ref={newsLetterRef}
          className="w-full h-10 px-3 border-none outline-transparent focus:outline-2 focus:outline-real-estate-accent rounded-md bg-white/10  text-white placeholder:text-white/60"
          placeholder="Your Email..."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {/* <Activity mode={error ? "visible" : "hidden"}>{email}</Activity> */}
        {/* activity component is in a exprimental phase right now (10/10/2025) */}
      </div>
      <ButtonClient
        handleClickFunction={handleClick}
        className="bg-real-estate-accent px-4 h-10 py-2  border-none text-black hover:bg-real-estate-accent/80 hover:text-black"
      >
        Subscribe
      </ButtonClient>
    </div>
  );
}

export default NewsLetter;
