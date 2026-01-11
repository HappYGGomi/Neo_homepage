"use client";

import { useEffect, useRef, useState } from "react";

const solutions = [
  {
    id: 1,
    title: "모바일 영업관리시스템",
    description: "스마트폰 전용 모바일 영업관리 솔루션으로 언제 어디서나 영업 활동을 관리할 수 있습니다.",
    url: "http://measypo.neoinfos.com",
    icon: "📱",
  },
  {
    id: 2,
    title: "영업/판매관리시스템",
    description: "고객/주문 관리 시스템으로 효율적인 영업 및 판매 관리를 위한 통합 솔루션입니다.",
    url: "http://rass.neoinfos.com",
    icon: "💼",
  },
  {
    id: 3,
    title: "물류센터관리시스템",
    description: "물류센터 및 배송 관리 시스템으로 입출고, 재고관리, 배송 등을 체계적으로 관리합니다.",
    url: "http://srass.neoinfos.com",
    icon: "📦",
  },
  {
    id: 4,
    title: "WMS시스템",
    description: "창고관리시스템(Warehouse Management System)으로 정확한 재고관리와 효율적인 운영을 지원합니다.",
    url: "http://wms.neoinfos.com",
    icon: "🏭",
  },
  {
    id: 5,
    title: "수발주관리시스템",
    description: "본사/매장 통합 관리 시스템으로 발주부터 수주까지 전 과정을 통합 관리합니다.",
    url: "http://easypo.neoinfos.com",
    icon: "🔄",
  },
];

export default function Solutions() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => new Set([...prev, index]));
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section id="solutions" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 gradient-text">
            솔루션
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ㈜네오정보는 영업, 수발주, 물류, 재고, POS, SCM 전략에서부터 물류 실행에 이르기까지, 
            전 영역의 우수한 솔루션을 보유하고 있으며, 이를 기반으로 고객의 업무 고도화 및 중장기적인 Partnership을 제공합니다.
          </p>
        </div>

        {/* 솔루션 카드 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={solution.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`card-3d bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group border border-transparent hover:border-primary/20 ${
                visibleCards.has(index) ? "scroll-animate visible" : "scroll-animate"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* 카드 배경 그라데이션 */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
              
              <div className="relative z-10">
                <div className="text-5xl mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 inline-block">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {solution.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {solution.description}
                </p>
                <a
                  href={solution.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-all group-hover:gap-2 gap-1 relative"
                >
                  <span className="relative z-10">자세히 보기</span>
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1 relative z-10"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7"></path>
                  </svg>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
