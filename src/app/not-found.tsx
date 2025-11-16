"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

function Notfound() {
  const router = useRouter();
  return (
    <div className="relative min-w-full min-h-[100dvh] flex items-center justify-center">
      <Image
        src={"/407b.png"}
        alt="404"
        fill
        priority
        style={{ objectFit: "cover" }}
      />
      <div className="absolute top-65 left-50 flex flex-col gap-5">
        <h1 className="text-9xl font-medium text-[#1443C3]">404</h1>
        <p className="max-w-[23rem]">
          Sorry, the page you are looking for doesn't exist or has been moved
          please go back to Home page.
        </p>
        <Button
          className="h-[40px] w-[225px] rounded-[40px] bg-[#1443C3] hover:bg-[#1443C3]/80 cursor-pointer"
          onClick={() => router.push("/")}
        >
          Go To Home
        </Button>
      </div>
    </div>
  );
}

export default Notfound;
