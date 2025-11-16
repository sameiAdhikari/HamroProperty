"use client";
import Aside from "@/components/myui/Aside";
import PropertyDispaly from "@/components/myui/PropertyDispaly";
import WhyChooseUs from "@/components/myui/WhyChooseUs";

export default function Home() {
  return (
    <>
      <PropertyDispaly />
      {/* <WhyChooseUs /> */}
    </>
    // <div className="grid grid-cols-[15%_1fr] min-h-[100dvh] overflow-scroll">
    //   {/* <Aside /> */}
    //   <PropertyDispaly />
    // </div>
  );
}

// old model

// import HowItWorks from "@/components/myui/HowItWorks";
// import FeaturedLand from "@/components/myui/FeaturedLand";
// import LandingPage from "@/components/myui/LandingPage";
// import WhyChooseUs from "@/components/myui/WhyChooseUs";
// export default function Home({}) {
//   return (
//     <div className=" font-sans items-center justify-items-center ">
//       <LandingPage />
//       <FeaturedLand />
//       <HowItWorks />
//       <WhyChooseUs />
//     </div>
//   );
// }
