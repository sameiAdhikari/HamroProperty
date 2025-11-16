import Image from "next/image";
import SearchFilterProperty from "./SearchFilterProperty";

function LandingPage() {
  return (
    <div className="relative  w-full h-[80dvh]  ">
      {/* <div className="bg-stone-950 absolute top-0 left-0 w-full h-[100%] opacity-20"></div> */}
      <Image
        width={800}
        height={500}
        src={"/home-copy.jpg"}
        alt="Background"
        className="absolute top-0 left-0 w-full h-[100%] object-cover "
      />
      <div className="absolute top-[50%] left-[50%] w-[65%] transform -translate-x-1/2 -translate-y-1/2 text-stone-100 bg-customBackground p-5 rounded-[10px] shadow-lg mt-10">
        <h1 className="text-4xl font-bold text-center">
          Welcome to Hamro Property
        </h1>
        <p className="text-lg text-center mb-8">
          Discover premium land opportunities or sell your property with ease.
          Connect with serious buyers and sellers in your area.
        </p>
        <SearchFilterProperty />
      </div>
    </div>
  );
}

export default LandingPage;
