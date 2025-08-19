import React from "react";
import Link from "next/link";

export default function Works() {
  return (
    <div className="flex flex-col items-center pb-20">
      <h1 className="font-display font-medium text-[#8E1702] text-[40px]/13 lg:text-[60px]/18">
        Works
      </h1>
      <div className="max-w-260 w-full bg-[#F4E5D5] shadow-2xl my-10 p-3 md:p-10">
        <img
          src="/images/spacetravel.png"
          alt=""
          className="grayscale-100 hover:grayscale-0 hover:scale-102 transition-all duration-500 bg-cover "
        />
        <div className="pt-10 flex flex-col justify-center lg:justify-between gap-2 sm:gap-5 text-black">
          <p className="text-[20px] sm:text-[30px] w-fit">Space Travel</p>
          <a href="https://qaizer-frontend-8.netlify.app/" target="_blank">
            <p className="text-[#8E1702] hover:text-white transition-all duration-200 underline w-fit p-2">
              live preview
            </p>
          </a>
        </div>
      </div>
      <Link
        href="/works"
        className="text-white hover:text-[#8E1702] bg-[#8E1702] hover:bg-white hover:scale-105 transition duration-500 text-[20px] p-3"
      >
        See more
      </Link>
    </div>
  );
}
