"use client";

import { useEffect, useRef, useState } from "react";

// 회사소개서에서 확인한 연혁 정보
const history = [
  {
    year: "2016~현재",
    period: "고도화",
    events: [
      "Neo패키지 출시 및 고도화",
      "R&D/New Tech. 접목한 고도화된 서비스 제공",
      "매출 CAGR 27.9%, 영업이익 CAGR 28.8% 달성",
      "2022년 매출 3,201백만원 기록",
    ],
  },
  {
    year: "2011~2015",
    period: "설립 및 안정화",
    events: [
      "㈜네오정보 설립",
      "네오정보 솔루션 한국저작권위원회 등록 (C-2012-004775)",
      "SK, LG, 메리츠, 코오롱 등 협력사 지정",
      "솔루션 제공 업체로의 입지 확보",
    ],
  },
];

export default function History() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleItems((prev) => new Set([...prev, index]));
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section id="history" className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 gradient-text">
            기업 연혁
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            네오정보의 성장과 발전의 발자취를 소개합니다
          </p>
        </div>

        {/* 연혁 타임라인 */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* 타임라인 라인 */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/30 via-primary to-primary/30 transform md:-translate-x-1/2"></div>

            {/* 연혁 항목 */}
            <div className="space-y-12">
              {history.map((item, index) => (
                <div
                  key={item.year}
                  ref={(el) => (itemRefs.current[index] = el)}
                  className={`relative flex items-start transition-all duration-700 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } ${
                    visibleItems.has(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                >
                  {/* 연도 */}
                  <div
                    className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex flex-col items-center justify-center font-bold shadow-xl z-10 hover:scale-110 transition-all duration-300 group ${
                      index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                    }`}
                  >
                    <span className="text-xs md:text-sm group-hover:scale-110 transition-transform">{item.period || ""}</span>
                    <span className="text-sm md:text-base group-hover:scale-110 transition-transform">{item.year}</span>
                  </div>

                  {/* 내용 */}
                  <div
                    className={`flex-1 ml-8 md:ml-0 ${
                      index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                    }`}
                  >
                    <div className="card-3d bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-primary/20 group">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                      <ul className="space-y-2 relative z-10">
                        {item.events.map((event, eventIndex) => (
                          <li
                            key={eventIndex}
                            className="flex items-start text-gray-700 group-hover:text-gray-900 transition-colors"
                          >
                            <span className="text-primary mr-2 mt-1 group-hover:scale-125 transition-transform">•</span>
                            <span className="group-hover:translate-x-1 transition-transform">{event}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
