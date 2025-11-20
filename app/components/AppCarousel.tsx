"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const appImages = [
  "/app/4F90B806-095E-4C1B-B824-07FCC55BA689.png",
  "/app/19B1D8B0-96B1-49B5-BA07-D841AABF3A7E.png",
  "/app/854CC005-E8FF-44F2-A5A8-FB30C4E0F4DA.png",
  "/app/37604EE7-E500-471D-811A-BE099B780A24.png",
];

export function AppCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? appImages.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === appImages.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full">
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {appImages.map((image, index) => (
            <div
              key={index}
              className="min-w-full flex justify-center px-4"
            >
              <div className="border-8 border-black rounded-[2.5rem] p-2 bg-black max-w-[300px] mx-auto">
                <div className="rounded-[2rem] overflow-hidden">
                  <Image
                    src={image}
                    alt={`Turi App Screenshot ${index + 1}`}
                    width={400}
                    height={800}
                    className="w-full h-auto object-cover"
                    priority={index === 0}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={goToPrevious}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:translate-x-0 z-10 bg-black text-white p-3 rounded-full hover:opacity-80 transition-opacity"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-0 z-10 bg-black text-white p-3 rounded-full hover:opacity-80 transition-opacity"
        aria-label="Next image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-8">
        {appImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? "bg-black w-8"
                : "bg-black opacity-30"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

