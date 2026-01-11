"use client";

import Image from "next/image";

export default function Vision() {
  return (
    <section id="vision" className="py-20 bg-gradient-to-br from-primary/5 via-white to-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* 섹션 헤더 */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Vision
            </h2>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              ㈜네오정보는 기존의 신뢰성 높은 Solution 기반의 고객 서비스에서 SCM 전 영역으로 관리 영역을 넓히고 
              신기술 융합을 통해 진보된 서비스를 제공하는 <span className="text-primary font-bold">Total Solution Service 기업의 Leader</span>를 목표로 합니다.
            </p>
          </div>

          {/* 핵심 가치 3가지 */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Reliability */}
            <div className="card-3d bg-white rounded-2xl p-8 shadow-xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-center mb-6 relative z-10">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <svg className="w-10 h-10 text-primary group-hover:text-primary-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-primary mb-3 group-hover:scale-105 transition-transform">Reliability</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  기 고도화된 Solution 기반의<br />
                  검증된 서비스 제공으로<br />
                  신뢰성 있는 서비스를 제공
                </p>
              </div>
            </div>

            {/* Integrated */}
            <div className="card-3d bg-white rounded-2xl p-8 shadow-xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-center mb-6 relative z-10">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <svg className="w-10 h-10 text-primary group-hover:text-primary-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-primary mb-3 group-hover:scale-105 transition-transform">Integrated</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  서비스 영역의 확장을 통해<br />
                  구매부터 판매까지 고객이 원하는<br />
                  SCM 전 영역에 대한 통합 관리 서비스 제공
                </p>
              </div>
            </div>

            {/* Evolution */}
            <div className="card-3d bg-white rounded-2xl p-8 shadow-xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="text-center mb-6 relative z-10">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <svg className="w-10 h-10 text-primary group-hover:text-primary-dark transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-primary mb-3 group-hover:scale-105 transition-transform">Evolution</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  New Tech.와 Solution을 결합,<br />
                  새로운 진화된 서비스를 제공하여<br />
                  고객과 함께 성장하는 네오정보
                </p>
              </div>
            </div>
          </div>

          {/* SCM 전 영역 - 플로우차트 */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              All Customer Business Areas (SCM)
            </h3>
            
            {/* SCM 플로우차트 이미지 */}
            <div className="mb-8 relative w-full">
              <div className="relative w-full h-auto">
                <Image
                  src="/scm_flowchart.png"
                  alt="All Customer Business Areas (SCM) 플로우차트"
                  width={1200}
                  height={600}
                  className="w-full h-auto rounded-xl shadow-lg"
                  priority
                  onError={(e) => {
                    // 이미지가 없을 경우 플로우차트 표시
                    e.currentTarget.style.display = 'none';
                    const flowchart = document.getElementById('scm-flowchart-fallback');
                    if (flowchart) flowchart.style.display = 'block';
                  }}
                />
              </div>
            </div>
            
            {/* 이미지가 없을 경우 플로우차트 구현 (fallback) */}
            <div id="scm-flowchart-fallback" className="mb-8 hidden">
              <div className="relative w-full overflow-x-auto">
                <div className="flex items-center justify-center gap-4 md:gap-6 min-w-max px-4">
                  {[
                    { 
                      name: "구매", 
                      nameEn: "Purchase",
                      icon: "🛒",
                      tech: { name: "Efficiency", icon: "⚡", position: "top" }
                    },
                    { 
                      name: "조달", 
                      nameEn: "Procurement",
                      icon: "✈️",
                      tech: null
                    },
                    { 
                      name: "생산/제조", 
                      nameEn: "Production",
                      icon: "🏭",
                      tech: { name: "Robotics", icon: "🤖", position: "bottom" }
                    },
                    { 
                      name: "유통/물류", 
                      nameEn: "Distribution",
                      icon: "📦",
                      tech: [
                        { name: "AI", icon: "🧠", position: "top" },
                        { name: "Automation", icon: "⚙️", position: "bottom" }
                      ]
                    },
                    { 
                      name: "영업", 
                      nameEn: "Sales",
                      icon: "💼",
                      tech: { name: "IoT", icon: "🌐", position: "top" }
                    },
                    { 
                      name: "판매", 
                      nameEn: "Retail",
                      icon: "🏪",
                      tech: null
                    },
                    { 
                      name: "배송/온라인", 
                      nameEn: "Delivery",
                      icon: "📮",
                      tech: { name: "Optimization", icon: "📊", position: "bottom" }
                    },
                  ].map((area, index) => (
                    <div key={index} className="flex flex-col items-center relative">
                      {/* 연결선 (마지막이 아니면) */}
                      {index < 6 && (
                        <div className="absolute left-full top-1/2 w-4 md:w-6 h-0.5 bg-primary transform -translate-y-1/2 z-0">
                          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-t-4 border-b-4 border-l-4 border-transparent border-l-primary"></div>
                        </div>
                      )}
                      
                      {/* 상단 기술 (있는 경우) */}
                      {area.tech && Array.isArray(area.tech) ? (
                        <div className="flex flex-col gap-2 mb-2">
                          {area.tech.map((t, i) => (
                            <div key={i} className="flex flex-col items-center">
                              <div className="text-2xl mb-1">{t.icon}</div>
                              <div className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">{t.name}</div>
                            </div>
                          ))}
                        </div>
                      ) : area.tech && area.tech.position === "top" ? (
                        <div className="flex flex-col items-center mb-2">
                          <div className="text-2xl mb-1">{area.tech.icon}</div>
                          <div className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">{area.tech.name}</div>
                          <div className="w-0.5 h-4 bg-primary/30"></div>
                        </div>
                      ) : null}
                      
                      {/* 메인 영역 */}
                      <div className="relative bg-gradient-to-br from-primary to-primary-dark rounded-full w-20 h-20 md:w-24 md:h-24 flex flex-col items-center justify-center shadow-lg hover:shadow-xl transition-all transform hover:scale-110 z-10">
                        <div className="text-3xl md:text-4xl mb-1">{area.icon}</div>
                        <div className="text-white text-xs font-bold text-center leading-tight">{area.name}</div>
                        <div className="text-white/80 text-[10px] font-medium">{area.nameEn}</div>
                      </div>
                      
                      {/* 하단 기술 (있는 경우) */}
                      {area.tech && !Array.isArray(area.tech) && area.tech.position === "bottom" ? (
                        <div className="flex flex-col items-center mt-2">
                          <div className="w-0.5 h-4 bg-primary/30"></div>
                          <div className="text-2xl mb-1">{area.tech.icon}</div>
                          <div className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">{area.tech.name}</div>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-600 text-lg">
              구매부터 판매까지 SCM 전 영역의 통합 관리
            </p>
          </div>

          {/* 신기술 융합 */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-8 text-center">
              신기술 융합을 통한 진화된 서비스
            </h3>
            <div className="grid md:grid-cols-5 gap-6">
              {[
                { name: "Robotics", desc: "로봇 기술", icon: "🤖" },
                { name: "Automation", desc: "자동화", icon: "⚙️" },
                { name: "Optimization", desc: "최적화", icon: "📊" },
                { name: "IoT", desc: "사물인터넷", icon: "🌐" },
                { name: "Efficiency", desc: "효율성", icon: "⚡" },
              ].map((tech, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className="text-5xl mb-3">{tech.icon}</div>
                  <h4 className="text-xl font-bold mb-2">{tech.name}</h4>
                  <p className="text-gray-300 text-sm">{tech.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <div className="inline-block bg-primary px-8 py-4 rounded-full">
                <h4 className="text-2xl md:text-3xl font-bold">
                  End-To-End Total Solution Service Leader
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
