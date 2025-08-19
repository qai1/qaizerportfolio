"use client";

import { motion } from "framer-motion";

const letters = Array.from("Qaizer Dhiwaqsha Alfazpoetro");

function getRandomColor() {
  const colors = [
    "#FF6B6B",
    "#6BCB77",
    "#4D96FF",
    "#FFD93D",
    "#FF6F91",
    "#845EC2",
    "#00C9A7",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default function PuzzleText() {
  return (
    <div className="hidden lg:flex sm:flex-wrap w-[590px] sm:justify-start">
      {letters.map((char, i) => (
        <motion.div
          key={i}
          initial={{ color: "#8E1702" }}
          whileHover={{
            color: getRandomColor(), // simplified: directly call here
            scale: 1.3,
          }}
          className="font-display flex"
          transition={{ duration: 0.1 }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.div>
      ))}
    </div>
  );
}
