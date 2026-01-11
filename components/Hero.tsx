"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; duration: number }>>([]);

  useEffect(() => {
    // 마우스 추적
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // 파티클 생성
    const createParticle = () => {
      const newParticle = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 3 + 2,
      };
      setParticles((prev) => [...prev.slice(-20), newParticle]);
    };

    window.addEventListener("mousemove", handleMouseMove);
    const particleInterval = setInterval(createParticle, 300);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(particleInterval);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-primary overflow-hidden">
      {/* 인터랙티브 배경 그라데이션 */}
      <div 
        className="absolute inset-0 animate-gradient"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.1) 0%, transparent 50%)`,
          transition: 'background 0.3s ease-out'
        }}
      />

      {/* 파티클 효과 */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: 'rgba(255, 255, 255, 0.5)',
            animation: `float ${particle.duration}s ease-in-out infinite`,
          }}
        />
      ))}

      {/* 배경 패턴 - 더 미묘하게 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* 메인 로고 - 텍스트 위에 배치 */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 animate-fade-in mb-4 group">
            <div className="absolute inset-0 animate-pulse-glow rounded-full blur-3xl opacity-50"></div>
            <div className="relative animate-float">
              <Image
                src="/Neo_logo_main.png"
                alt="네오정보 메인 로고"
                fill
                className="object-contain drop-shadow-2xl transition-transform duration-300 group-hover:scale-110"
                priority
              />
            </div>
          </div>

          {/* 메인 타이틀 */}
          <div className="space-y-4 animate-slide-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white">
              주식회사 네오정보
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-light">
              혁신적인 비즈니스 솔루션으로<br />
              당신의 성장을 함께합니다
            </p>
          </div>

          {/* 서브 타이틀 */}
          <div className="pt-8 animate-fade-in-delay">
            <p className="text-lg md:text-xl text-white/80 max-w-2xl">
              영업관리, 물류관리, WMS 등 다양한 비즈니스 솔루션을 제공하는
              <br className="hidden md:block" />
              소프트웨어 개발 전문 기업입니다.
            </p>
          </div>

          {/* CTA 버튼 */}
          <div className="pt-8 animate-fade-in-delay">
            <a
              href="#solutions"
              className="btn-interactive inline-block px-8 py-4 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-xl relative z-10"
            >
              <span className="relative z-10">솔루션 보기</span>
            </a>
          </div>
        </div>
      </div>

      {/* 스크롤 인디케이터 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}
