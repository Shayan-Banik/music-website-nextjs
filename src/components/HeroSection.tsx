"use client";
import React from "react";
import Link from "next/link";
import { Spotlight } from "./ui/Spotlight";
import { Button } from "./ui/moving-border";


const HeroSection = () => {
  return (
    <div className="h-auto md:h-[48rem] w-full rounded-md flex flex-col items-center justify-center relative mx-auto overflow-hidden py-10 md:py-0 ">
        <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="blue"
      />
      <div className="p-4 z-10 relative text-center w-full">
        <h1 className="mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500">Master the art of music</h1>
        <p className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto">
          Join our community of music enthusiasts and elevate your skills with
          expert tutorials, resources, and support. Lorem ipsum, dolor sit amet
          consectetur adipisicing elit. Eum, temporibus.
        </p>
        <div className="mt-6">
          <Link href={"/courses"}>
          <Button borderRadius="1.75rem" className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800 cursor-pointer">Explore Courses</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
