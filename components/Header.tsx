"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative w-12 h-12">
              <Image
                src="/Neo_logo.png"
                alt="네오정보 로고"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className={`text-xl font-bold transition-colors ${
              isScrolled ? "text-gray-900" : "text-white"
            }`}>
              네오정보
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#solutions"
              className={`transition-colors hover:text-primary ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              솔루션
            </a>
            <a
              href="#about"
              className={`transition-colors hover:text-primary ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              회사소개
            </a>
            <a
              href="#vision"
              className={`transition-colors hover:text-primary ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              Vision
            </a>
            <a
              href="#history"
              className={`transition-colors hover:text-primary ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              연혁
            </a>
            <a
              href="#references"
              className={`transition-colors hover:text-primary ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              레퍼런스
            </a>
            <a
              href="#contact"
              className={`transition-colors hover:text-primary ${
                isScrolled ? "text-gray-700" : "text-white"
              }`}
            >
              문의하기
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
