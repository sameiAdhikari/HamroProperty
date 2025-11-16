"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NoResults() {
  const router = useRouter();
  return (
    <div className=" px-6 ">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-start mt-[-150px] gap-6"
      >
        <p className="text-6xl font-bold text-black">Opps !</p>
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-2xl font-semibold text-gray-800">
            No Results Found
          </h2>
          <p className="max-w-5xl text-gray-500 text-center">
            We couldn’t find any properties matching your query or filters. Try
            adjusting your query or filtering parameters.
          </p>
        </div>

        {
          <button
            className="mt-4 flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2 text-white transition hover:bg-indigo-700"
            // onClick={() => router.replace("/")}
            onClick={() => window.location.reload()}
          >
            <Search size={28} />
            Reset Filters
          </button>
        }
      </motion.div>
    </div>
  );
}
