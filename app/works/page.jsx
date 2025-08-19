import React from "react";
import aboutData from "../data/About";
aboutData;

export default function WorksPage() {
  return (
    <main className="flex flex-col z-0 pt-50 items-center">
      <section className="Hero flex flex-col justify-center items-center text-center lg:text-left gap-7 lg:gap-30 px-5">
        <h1 className="font-display font-medium pt-15 text-[#8E1702] text-[40px]/13 lg:text-[60px]/18">
          My Works
        </h1>
        <div className="flex flex-wrap justify-center pt-10 lg:pt-0 pb-20 gap-10">
          {aboutData.map((Data, index) => (
            <div
              className="max-w-150 w-full bg-[#F4E5D5] shadow-2xl p-10"
              key={index}
            >
              <img
                src={Data.img}
                alt=""
                className="grayscale-100 hover:grayscale-0 hover:scale-102 transition-all duration-500 bg-cover "
              />
              <div className="pt-10 flex flex-col justify-center lg:justify-between gap-2 sm:gap-5 text-black">
                <p className="text-[20px] sm:text-[30px] w-fit">{Data.title}</p>
                <a href={Data.link} target="_blank">
                  <p className="text-[#8E1702] hover:text-white transition-all duration-300 underline w-fit p-2">
                    {Data.cta}
                  </p>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
