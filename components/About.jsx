import React from "react";
import Tools from "../app/data/Tools";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="font-display font-medium text-[#8E1702] text-[40px]/13 lg:text-[60px]/18">
        About
      </h1>
      <div className="flex flex-col-reverse lg:flex-row-reverse items-center py-5 gap-10 lg:gap-20">
        <motion.div
          initial={{
            opacity: 0,
            translateX: 50,
            transition: { duration: 0.5 },
          }}
          transition={{ duration: 0.5, delay: 0.2 }}
          whileInView={{ opacity: 1, translateX: 0 }}
        >
          <p className="font-main bg-[url(/paper3.webp)] lg:text-[18px] text-black text-justify max-w-180 lg:w-150 px-10 py-15">
            I’m a web developer who enjoys creating clean, user-friendly digital
            experiences. I start by designing interfaces in Figma, focusing on
            usability and visual clarity. Then, I build those designs using
            Next.js, delivering fast and responsive websites. With a strong eye
            for detail and a passion for both design and code, I aim to create
            websites that not only look great but work seamlessly.
          </p>
        </motion.div>
        <motion.div
          className="lg:my-20 pt-5 px-5 pb-10 shadow-2xl lg:shadow-none hover:shadow-2xl bg-[url(/paper3.webp)] transition-all duration-1000"
          initial={{ opacity: 0, rotate: -20 }}
          whileInView={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <img
            src="/images/me2.jpg"
            alt=""
            className="min-h-30 max-h-50 sm:min-h-50 sm:max-h-70 flex bg-no-repeat bg-cover"
          />
        </motion.div>
      </div>
      <h1 className="font-display font-medium pt-15 text-[#8E1702] text-[40px]/13 lg:text-[60px]/18">
        Tools
      </h1>
      <div className="flex flex-wrap justify-center py-5 gap-10">
        {Tools.map((Tool, index) => (
          <div
            className="bg-[#F4E5D5] hover:scale-110 hover:shadow-xl transition-all duration-500 p-10"
            key={index}
          >
            <img src={Tool.icon} alt="" className="size-15 lg:size-25" />
          </div>
        ))}
      </div>
    </div>
  );
}
