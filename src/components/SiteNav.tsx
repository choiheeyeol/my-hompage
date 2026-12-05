import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

// 상세 페이지(폐업·사업정리, 재산제세, FAQ 등)에서 함께 쓰는 위쪽 메뉴
// mobileOnly: 넓은 화면 메뉴에서는 빼고 휴대폰 메뉴에만 보여 줌 (홈은 로고로 이동 가능)
export const SUB_NAV_LINKS = [
  { href: '/', label: '홈', mobileOnly: true },
  { href: '/#introduction', label: '세무사 소개' },
  { href: '/#services', label: '서비스', mobileOnly: true },
  { href: '/bookkeeping/', label: '기장·세무신고' },
  { href: '/property/', label: '양도·상속·증여' },
  { href: '/closure/', label: '폐업·사업정리' },
  { href: '/faq/', label: '자주 묻는 질문' },
];

interface Props {
  current: string;      // 지금 페이지 주소 (예: '/faq/')
  consultHref?: string; // 상담신청 버튼이 갈 곳
}

const SiteNav: React.FC<Props> = ({ current, consultHref = '/#contact' }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm" aria-label="주요 네비게이션">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="/" className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-tight">
            <span className="text-amber-600">최희열</span> 세무회계사무소
          </a>
          <div className="hidden lg:flex items-center space-x-7 whitespace-nowrap">
            {SUB_NAV_LINKS.filter((l) => !('mobileOnly' in l && l.mobileOnly)).map((l) => (
              <a key={l.href} href={l.href} aria-current={l.href === current ? 'page' : undefined} className={`transition-colors font-medium ${l.href === current ? 'text-amber-600' : 'text-slate-600 hover:text-amber-600'}`}>{l.label}</a>
            ))}
            <a href={consultHref} className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">상담신청</a>
          </div>
          <button className="lg:hidden p-2 text-slate-600 hover:text-amber-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기/닫기">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-slate-100">
            {SUB_NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={`block px-4 py-2 hover:bg-slate-50 font-medium ${l.href === current ? 'text-amber-600' : 'text-slate-600 hover:text-amber-600'}`}>{l.label}</a>
            ))}
            <a href={consultHref} className="block px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 font-medium">상담신청</a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default SiteNav;
