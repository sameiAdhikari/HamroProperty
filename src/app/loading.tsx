// "use client";
import { ScaleLoader } from "react-spinners";
function Spinner() {
  return (
    <div className="w-full min-h-[100dvh] flex justify-center items-center bg-white/20">
      <ScaleLoader color="#ecc51c" />
    </div>
  );
}

export default Spinner;
