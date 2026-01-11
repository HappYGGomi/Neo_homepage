"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* 섹션 헤더 */}
          <div className={`text-center mb-16 scroll-animate ${isVisible ? "visible" : ""}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 gradient-text">
              회사소개
            </h2>
            <p className="text-xl text-gray-600">
              영업, 수발주, 물류, 재고, POS, SCM 솔루션 공급 및 컨설팅 전문 기업
            </p>
          </div>

          {/* 회사 소개 내용 */}
          <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
            <div className={`bg-gradient-to-r from-primary/10 to-transparent p-8 rounded-2xl border-l-4 border-primary hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] scroll-animate ${isVisible ? "visible" : ""}`}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                ㈜네오정보 일반 현황
              </h3>
              <p className="mb-4">
                ㈜네오정보는 <strong>"영업, 수발주, 물류, 재고, POS, SCM 솔루션 공급 및 컨설팅 전문 기업"</strong>으로 
                고객의 실질적인 가치 창출과 지속적인 경쟁력 강화를 위한 솔루션 및 서비스를 제공하는 기업입니다.
              </p>
              <p className="text-xl font-semibold text-primary mb-4">
                "고객에게 가치를 제공하고 신뢰받는 최고의 영업, 수발주, 물류, 재고, POS, SCM 서비스 기업"
              </p>
            </div>

            {/* 핵심 역량 */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {[
                {
                  title: "검증된 Best Solution 및 최신 IT 기술 보유",
                  desc: "검증된 솔루션과 최신 IT 기술을 보유하여 고객에게 최상의 서비스를 제공합니다.",
                },
                {
                  title: "국내 대기업 위주 프로젝트 수행 경험과 Know-how",
                  desc: "국내 주요 대기업과의 프로젝트 수행 경험을 바탕으로 축적된 전문 지식을 보유하고 있습니다.",
                },
                {
                  title: "최고의 전문 인력 구성",
                  desc: "전 직원의 90% 이상이 컨설팅 및 솔루션 전문가로 구성되어 있습니다.",
                },
                {
                  title: "최상의 컨설팅 및 구현 서비스 제공",
                  desc: "전문 인력을 통한 최상의 컨설팅 및 구현 서비스를 제공합니다.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`card-3d bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:border-primary/40 hover:shadow-xl transition-all duration-500 group scroll-animate ${
                    isVisible ? "visible" : ""
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 flex items-center relative z-10 group-hover:text-primary transition-colors">
                    <span className="text-primary mr-2 group-hover:scale-125 transition-transform">✓</span>
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-sm relative z-10">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* 보유 솔루션 영역 */}
            <div className="mt-12 bg-gray-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                보유 솔루션 영역
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["물류", "재고", "POS", "SCM", "WMS", "RFID", "수발주", "영업"].map((solution) => (
                  <div
                    key={solution}
                    className="bg-white p-4 rounded-lg text-center font-semibold text-gray-700 shadow-md hover:shadow-lg transition-shadow"
                  >
                    {solution}
                  </div>
                ))}
              </div>
              <p className="text-center text-sm text-gray-500 mt-4">
                ※ WMS/EasyPO 자체 교육 과정 운영
              </p>
            </div>

            {/* 조직 구성 */}
            <div className="mt-12 bg-gradient-to-br from-primary/5 to-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                조직 및 인원
              </h3>
              <p className="text-gray-700 mb-6">
                ㈜네오정보는 전 직원의 90% 이상이 SCM, 물류, 재고, WMS, RFID, POS, 영업, 수발주 분야의 
                전문가로 구성된 최상의 인적 자원을 보유하고 있으며, 이를 통해 고객에게 최상의 컨설팅과 
                솔루션 구현 서비스를 제공하고 있습니다.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">WMS Team (8)</h4>
                  <p className="text-sm text-gray-600">Warehouse Management System 전문팀</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">EasyPO Team (5)</h4>
                  <p className="text-sm text-gray-600">웹 수발주(주문 수집) 시스템 전문팀</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">NSP Team (5)</h4>
                  <p className="text-sm text-gray-600">Neo Sales Portal 시스템 전문팀</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md md:col-span-3">
                  <h4 className="font-bold text-lg text-gray-900 mb-2">시스템 운영 그룹 (13)</h4>
                  <p className="text-sm text-gray-600">
                    SI 운영 - 이랜드: WMS, FASS 구축 후 운영 / LF: RFID, 전사(센터/점포) 관리 구축 후 운영 / 시몬스: WMS 구축 후 운영
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
