"use client";

const businessAreas = [
  {
    title: "SI/SM",
    description: "시스템 통합 및 유지보수",
    services: [
      "요구분석/시스템화",
      "정보기술 기획",
      "시스템 설계/개발",
      "시스템 설치/사용자 교육",
      "시스템 통합 운영",
      "고객의 정보 처리 업무 대행",
      "장기 계약에 의한 일괄 서비스",
    ],
    icon: "🔧",
  },
  {
    title: "POS/RF System",
    description: "POS 및 무선 주파수 시스템",
    services: [
      "RF를 활용한 CRM",
      "WEB POS System 구축",
      "POS Package",
      "PDA(WEB) 판매/물류/고객 시스템 및 장비 구축",
    ],
    icon: "💳",
  },
  {
    title: "Network/Maintenance",
    description: "네트워크 구축 및 유지보수",
    services: [
      "H/W, S/W, N/W 통합 구축",
      "시스템 설치 및 사용자 교육",
      "통합 서비스/유지보수",
      "Call Center 운영 및 지원",
    ],
    icon: "🌐",
  },
  {
    title: "IT Consulting Service",
    description: "IT 컨설팅 서비스",
    services: [
      "Solution Consulting",
      "System 진단 및 평가",
      "Project Health Check",
      "산업별 전문가 서비스",
    ],
    icon: "💡",
  },
];

export default function BusinessAreas() {
  return (
    <section id="business-areas" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            사업 영역
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ㈜네오정보는 영업, 수발주, 물류, 재고, POS, SCM 분야에 이르기까지 사업장에 대한 종합적인 서비스를 제공하고 있으며,
            통합적인 접근에 의한 시너지를 극대화하여 고객에게 최대의 Value를 제공합니다.
          </p>
        </div>

        {/* 사업 영역 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {businessAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="flex items-start mb-6">
                <div className="text-5xl mr-4">{area.icon}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {area.title}
                  </h3>
                  <p className="text-gray-600">{area.description}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {area.services.map((service, serviceIndex) => (
                  <li
                    key={serviceIndex}
                    className="flex items-start text-gray-700 text-sm"
                  >
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
