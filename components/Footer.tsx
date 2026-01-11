"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">
              © {new Date().getFullYear()} 주식회사 네오정보. All rights reserved.
            </p>
          </div>
          <div className="flex items-center space-x-6 flex-wrap justify-center">
            <a
              href="http://www.neoinfos.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-white transition-colors"
            >
              기존 홈페이지
            </a>
            <a
              href="#solutions"
              className="text-sm hover:text-white transition-colors"
            >
              솔루션
            </a>
            <a
              href="#about"
              className="text-sm hover:text-white transition-colors"
            >
              회사소개
            </a>
            <a
              href="#history"
              className="text-sm hover:text-white transition-colors"
            >
              연혁
            </a>
            <a
              href="#references"
              className="text-sm hover:text-white transition-colors"
            >
              레퍼런스
            </a>
            <a
              href="#contact"
              className="text-sm hover:text-white transition-colors"
            >
              문의하기
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
