"use client";

// 회사소개서에서 확인한 주요 레퍼런스
const references = [
  {
    name: "이랜드",
    description: "WMS, FASS 구축 후 운영",
    category: "패션/유통",
    solutions: ["WMS", "FASS"],
  },
  {
    name: "LF",
    description: "RFID, 전사(센터/점포) 관리 구축 후 운영, RMS (RFID Management System)",
    category: "패션/유통",
    solutions: ["RFID", "RMS", "전사관리"],
  },
  {
    name: "시몬스",
    description: "WMS 구축 후 운영",
    category: "가구/침구",
    solutions: ["WMS"],
    url: "http://csteam.simmons.co.kr:7021",
  },
  {
    name: "조선웰딩",
    description: "수발주관리시스템 구축",
    category: "제조업",
    solutions: ["수발주관리"],
    url: "http://b2b.chosunwelding.com",
  },
];

export default function References() {
  return (
    <section id="references" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* 섹션 헤더 */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            주요 레퍼런스
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            네오정보와 함께 성장한 주요 고객사들을 소개합니다
          </p>
        </div>

        {/* 레퍼런스 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {references.map((ref, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  {ref.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {ref.name}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {ref.description}
              </p>
              {ref.solutions && (
                <div className="mb-4 flex flex-wrap gap-2">
                  {ref.solutions.map((solution, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded"
                    >
                      {solution}
                    </span>
                  ))}
                </div>
              )}
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors group"
                >
                  자세히 보기
                  <svg
                    className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7"></path>
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>

        {/* 레퍼런스가 적을 경우 안내 메시지 */}
        {references.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              레퍼런스 정보를 추가해주세요.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
