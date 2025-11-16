import { brandName } from "@/constant/constant";
import { IoPeopleOutline } from "react-icons/io5";
import { LiaUserClockSolid } from "react-icons/lia";
import { LuAward } from "react-icons/lu";
import { MdVerifiedUser } from "react-icons/md";
import { SiWorldhealthorganization } from "react-icons/si";
import { TbHeadset } from "react-icons/tb";

function WhyChooseUs() {
  return (
    <section className="w-full flex flex-col justify-center items-center bg-real-estate-neutral px-10 py-15">
      <h1 className="capitalize text-3xl lg:text-4xl font-bold text-real-estate-dark mb-4">
        why choose <span>{brandName}</span> ?
      </h1>
      <p className="text-xl text-stone-950/70 text-center">
        We're committed to making land transactions simple, secure, and
        successful. Here's what sets us <br /> apart from other platforms.
      </p>
      <div className="w-full grid grid-cols-3 gap-10 mt-10">
        <div className="max-w-[100%] h-[18rem] flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#ffffff] to-[#F8F9FA] border border-text-muted py-8 px-10 text-center hover:shadow-xl">
          <p className="w-16 h-16 flex items-center justify-center bg-real-estate-primary/10 rounded-full">
            <MdVerifiedUser className="text-4xl text-chart-2" />
          </p>
          <h3 className="font-semibold text-2xl capitalize">
            varified listings
          </h3>
          <p className="text-text-muted">
            Every property is thoroughly verified with legal documentation and
            ownership confirmation before going live.
          </p>
        </div>
        <div className="max-w-[100%] h-[18rem] flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#ffffff] to-[#F8F9FA] border border-text-muted py-8 px-10 text-center hover:shadow-xl">
          <p className="w-16 h-16 flex items-center justify-center bg-real-estate-primary/10 rounded-full">
            <SiWorldhealthorganization className="text-4xl text-chart-2" />
          </p>
          <h3 className="font-semibold text-2xl capitalize">
            nationwide coverage
          </h3>
          <p className="text-text-muted">
            access land opportunities across all 77 states with local market
            insights and regional expertise.
          </p>
        </div>
        <div className="max-w-[100%] h-[18rem] flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#ffffff] to-[#F8F9FA] border border-text-muted py-8 px-10 text-center hover:shadow-xl">
          <p className="w-16 h-16 flex items-center justify-center bg-real-estate-primary/10 rounded-full">
            <IoPeopleOutline className="text-4xl text-chart-2" />
          </p>
          <h3 className="font-semibold text-2xl capitalize">expert support</h3>
          <p className="text-text-muted">
            our team of land specialists provides guidance throughout your
            buying or selling journey.
          </p>
        </div>
        <div className="max-w-[100%] h-[18rem] flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#ffffff] to-[#F8F9FA] border border-text-muted py-8 px-10 text-center hover:shadow-xl">
          <p className="w-16 h-16 flex items-center justify-center bg-real-estate-primary/10 rounded-full">
            <LiaUserClockSolid className="text-4xl text-chart-2" />
          </p>
          <h3 className="font-semibold text-2xl capitalize">
            fast transactions
          </h3>
          <p className="text-text-muted">
            Streamlined processes and digital tools help complete transactions
            40% faster than traditional methods.
          </p>
        </div>

        <div className="max-w-[100%] h-[18rem] flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#ffffff] to-[#F8F9FA] border border-text-muted py-8 px-10 text-center hover:shadow-xl">
          <p className="w-16 h-16 flex items-center justify-center bg-real-estate-primary/10 rounded-full">
            <LuAward className="text-4xl text-chart-2" />
          </p>
          <h3 className="font-semibold text-2xl capitalize">market leading</h3>
          <p className="text-text-muted">
            Trusted by over 50,000 users with $2.8 billion in successful land
            transactions completed.
          </p>
        </div>
        <div className="max-w-[100%] h-[18rem] flex flex-col items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#ffffff] to-[#F8F9FA] border border-text-muted py-8 px-10 text-center hover:shadow-xl">
          <p className="w-16 h-16 flex items-center justify-center bg-real-estate-primary/10 rounded-full">
            <TbHeadset className="text-4xl text-chart-2" />
          </p>
          <h3 className="font-semibold text-2xl capitalize">
            24/7 customer care
          </h3>
          <p className="text-text-muted">
            Round-the-clock support to answer questions and assist with any part
            of your transaction.
          </p>
        </div>
      </div>
      <div className="flex justify-between items-center w-full py-10 px-25 mt-15 rounded-3xl bg-chart-2">
        <div className="flex flex-col items-center justify-center">
          <p className="text-5xl text-real-estate-accent font-bold">50K+</p>
          <p className="text-[18px] text-stone-50 capitalize mt-1">
            happy customers
          </p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-5xl text-real-estate-accent font-bold">$2.8B</p>
          <p className="text-[18px] text-stone-50 capitalize mt-1">
            Trasnsactions completed
          </p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-5xl text-real-estate-accent font-bold">15K+</p>
          <p className="text-[18px] text-stone-50 capitalize mt-1">
            active listings
          </p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <p className="text-5xl text-real-estate-accent font-bold">98%</p>
          <p className="text-[18px] text-stone-50 capitalize mt-1">
            satisfaction rate
          </p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
