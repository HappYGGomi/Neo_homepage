"use client";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* 섹션 헤더 */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              문의하기
            </h2>
            <p className="text-xl text-gray-300">
              궁금한 사항이 있으시면 언제든지 연락주세요
            </p>
          </div>

          {/* 연락처 정보 */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">전화</h3>
              </div>
              <div className="space-y-2 text-gray-300">
                <p className="text-lg">
                  <span className="font-semibold">사업담당:</span>
                </p>
                <p className="text-xl font-semibold">070-7636-1781</p>
                <p className="text-xl font-semibold">010-2215-0217</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">이메일</h3>
              </div>
              <div className="space-y-2 text-gray-300">
                <p className="text-lg">
                  <span className="font-semibold">문의:</span>
                </p>
                <a
                  href="mailto:idjavaking@neoinfos.com"
                  className="text-xl font-semibold hover:text-primary transition-colors block"
                >
                  idjavaking@neoinfos.com
                </a>
              </div>
            </div>
          </div>

          {/* 데모 사이트 안내 */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 text-center">
            <p className="text-lg text-gray-300 mb-2">
              <span className="font-semibold text-white">DEMO SITE</span> 이용을 원하시면
            </p>
            <p className="text-xl font-semibold text-primary">
              메일을 통해 Login ID 요청 부탁드립니다
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
