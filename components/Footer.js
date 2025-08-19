import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#8E1702] py-5 px-10 gap-5 flex flex-col">
      <div className="">
        <img src="/whitelogo.svg" alt="" className="absolute size-60" />
        <div className="flex flex-col sm:flex-row sm:justify-end justify-start items-start sm:items-end sm:gap-5">
          <ul className="flex flex-col pt-60 sm:pt-20 pb-2 text-white justify-center items-start">
            <h1 className="font-display text-[30px]">Links</h1>
            <li>
              <Link href="/" className="hover:text-[#6D1202] trans text-[20px]">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/works"
                className="hover:text-[#6D1202] trans text-[20px]"
              >
                Works
              </Link>
            </li>
          </ul>
          <ul className="flex flex-col sm:pt-20 pb-2 text-white justify-center items-start">
            <h1 className="font-display text-[30px]">Social</h1>
            <li className="hover:text-[#6D1202] trans text-[20px]">
              <a
                target="_blank"
                href="https://mail.google.com/mail/u/0/?view=cm&tf=1&fs=1&to=dhiazalfazpoetro@gmail.com"
              >
                Gmail
              </a>
            </li>
            <li className="hover:text-[#6D1202] trans text-[20px]">
              <a target="_blank" href="www.linkedin.com/in/qaizeralfaz">
                LinkedIn
              </a>
            </li>
            <li className="hover:text-[#6D1202] trans text-[20px]">
              <a target="_blank" href="https://github.com/qai1">
                GitHub
              </a>
            </li>
            <li className="hover:text-[#6D1202] trans text-[20px]">
              <a target="_blank" href="https://www.instagram.com/dhyasalvaz/">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-row-reverse justify-center items-center text-center gap-5 p-2 text-white">
        <p>2025 @ Qaizer Dhiwaqsha Alfazpoetro</p>
        <a href="https://kodein.sch.id">
          <img src="/logo-kdn.png" alt="" className="h-8 bg-cover" />
        </a>
      </div>
    </footer>
  );
}
