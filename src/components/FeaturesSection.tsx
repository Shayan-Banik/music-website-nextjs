"use client";
import React from "react";
import Link from "next/link";
import coursesData from "../data/music";
import { BackgroundGradient } from "./ui/background-gradient";

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
  duration: string;
}

const FeaturesSection = () => {
  const featuredCourses = coursesData.courses.filter(
    (course: Course) => course.isFeatured
  );

  return (
    <div className="pt-12 bg-gray-900 flex flex-col px-4 sm:px-6 lg:px-8">
      <div className="">
        <div className="text-center">
          <h2 className="uppercase mb-3 text-base text-teal-600 font-semibold tracking-wide">
            featured courses
          </h2>
          <p className="capitalize text-4xl font-bold">learn with the best</p>
        </div>
      </div>
      <div className="my-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Course Card  */}
          {featuredCourses.map((course: Course) => {
            return (
              <div key={course.id}  className="course-card flex justify-center">
                <BackgroundGradient
                  className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm"
                  animate={true}>
                  <div className="bg-gray-800 rounded-3xl p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center mb-4">
                        {/* <IconAppWindow className="text-teal-500 mr-2" /> */}
                        <h3 className="text-xl font-semibold text-white">
                          {course.title}
                        </h3>

                      </div>
                      <p className="text-gray-300 mb-1">{course.description}</p>
                      
                    </div>
                    <div className="mt-4">
                      <p className="text-teal-400 font-bold">
                        Instructor: {course.instructor}
                      </p>
                      <p className="text-teal-400 font-bold">
                        Duration: {course.duration}
                      </p>
                      <p className="text-white font-bold text-lg mt-2">
                        ${course.price}
                      </p>
                      <Link className="text-blue-600" href={`/courses/${course.slug}`}>Learn more</Link>
                    </div>
                  </div>
                </BackgroundGradient>
              </div>
            );
          })}
        </div>
      </div>
      <div className="m-10 text-center">
        <Link
          href={"/courses"}
          className="px-6 py-3 rounded-full border border-teal-600 text-teal-600 font-bold hover:bg-teal-600 hover:text-white transition">
          View all courses
        </Link>
      </div>
    </div>
  );
};

export default FeaturesSection;
