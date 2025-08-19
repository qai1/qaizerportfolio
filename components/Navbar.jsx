"use client";
import Link from "next/link";
import React from "react";
import { useState } from "react";

export default function Navbar() {
  const [isMenu, setIsMenu] = useState(false);

  return (
    <nav className="fixed z-50 w-full py-1 px-10 flex flex-row justify-between items-center">
      <Link href="/">
        <img src="/logo.svg" alt="" className="size-30 flex" />
      </Link>
    </nav>
  );
}
