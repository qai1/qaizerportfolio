"use client";

import React from "react";
import DrawCircleText from "@/components/DrawCircleText";
import PuzzleText from "@/components/ColoredTexts";
import About from "@/components/About";
import Works from "@/components/Works";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="flex flex-col z-0 pt-50 items-center">
      <section className="Hero flex flex-col lg:flex-row justify-center items-center text-center lg:text-left gap-7 lg:gap-30 px-5">
        <motion.div
          className="text-black lg:py-50"
          initial={{
            opacity: 0,
            translateX: 50,
            transition: { duration: 0.5 },
          }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileInView={{ opacity: 1, translateX: 0 }}
        >
          <p className="font-main text-[30px]">Hello, I'm</p>
          <h1 className="font-display lg:hidden max-w-150 text-[#8E1702] text-[40px]/13 lg:text-[60px]/18">
            Qaizer Dhiwaqsha Alfazpoetro
          </h1>
          <h1 className="max-w-[433px] justify-start w-full text-[#8E1702] lg:text-[80px]/18">
            <PuzzleText />
          </h1>
          <DrawCircleText />
        </motion.div>
      </section>
      <section className="About flex flex-col-reverse lg:flex-row lg:text-left gap-7 lg:gap-30 pt-28 px-5">
        <About />
      </section>
      <section className="Works flex flex-col-reverse lg:flex-row lg:text-left gap-7 lg:gap-30 pt-28 px-5">
        <Works />
      </section>
    </main>
  );
}
