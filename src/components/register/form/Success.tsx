import { Check } from "lucide-react";
import React from "react";

export const Success = () => {
  return (
    <div className="w-full flex flex-col  items-center ">
      <div className=" flex items-center justify-center h-9 w-9 border-4 rounded-full border-[#C5A6FF]"><Check className="text-[#C5A6FF] font-bold"/></div>
      <div className="text-[#F6F2FF] text-[30px]  mt-4">You're all set!</div>
      <div className="text-[#FAF5FF] text-[14px] mt-3">Your profile has been created</div>
    </div>
  );
};
