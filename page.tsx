"use client";

import { useEffect, useRef } from "react";

export default function Page() {
  const carRef = useRef<HTMLImageElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollValue = window.scrollY;

      // Move car
      if (carRef.current) {
        carRef.current.style.transform = `translateX(${scrollValue * 0.5}px)`;
      }

      // Fade text
      if (textRef.current) {
        const opacity = 1 - scrollValue / 400;
        textRef.current.style.opacity =
          opacity > 0 ? opacity.toString() : "0";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="h-[200vh] bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden">

      {/* Hero Section */}
      <div
        ref={textRef}
        className="h-screen flex flex-col items-center justify-center text-center transition-opacity duration-200"
      >
        <h1 className="text-6xl font-bold tracking-[0.4em] mb-8">
          WELCOME ITZFIZZ
        </h1>

        <div className="flex gap-12 text-lg">
          <div>95% Client Retention</div>
          <div>120+ Projects Delivered</div>
          <div>4.9 Rating</div>
        </div>
      </div>

      {/* Car Section */}
      <div className="relative h-screen flex items-center overflow-hidden">
        <div className="relative w-full pl-10">

          {/* Headlight Glow */}
          <div className="absolute left-[280px] top-[95px] w-40 h-6 bg-yellow-300 opacity-40 blur-2xl rounded-full"></div>

          {/* Car */}
          <img
            ref={carRef}
            src="/car.png"
            alt="car"
            className="w-96 transition-transform duration-75 relative z-10"
          />

          {/* Road Line */}
          <div className="absolute bottom-6 left-0 w-full h-1 bg-white opacity-20 overflow-hidden">
            <div className="road-line h-full w-40 bg-white"></div>
          </div>

        </div>
      </div>

    </div>
  );
}