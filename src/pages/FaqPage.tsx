import React, { useState } from 'react';
import { Menu, X, MessageCircle, ChevronDown } from 'lucide-react';
import Footer from '../components/Footer';
import { FAQ_ITEMS } from '../faqData';
import { CONTACT_INFO } from '../constants';

// 자주 묻는 질문 페이지 (/faq/)
const navLinks = [
  { href: '/', label: '홈' },
  { href: '/#introduction', label: '세무사 소개' },
  { href: '/#services', label: '서비스' },
  { href: '/closure/', label: '폐업·사업정리' },
  { href: '/faq/', label: '자주 묻는 질문' },
];

const FaqPage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-500 selection:text-white">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm" aria-label="주요 네비게이션">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              <span className="text-amber-600">최희열</span> 세무회계사무소
            </a>
            <div className="hidden lg:flex items-center space-x-8 whitespace-nowrap">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className={`transition-colors font-medium ${l.href === '/faq/' ? 'text-amber-600' : 'text-slate-600 hover:text-amber-600'}`}>{l.label}</a>
              ))}
              <a href="/#contact" className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">상담신청</a>
            </div>
            <button className="lg:hidden p-2 text-slate-600 hover:text-amber-600 transition-colors" onClick={() => setMenuOpen(!menuOpen)} aria-label="메뉴 열기/닫기">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {menuOpen && (
            <div className="lg:hidden py-4 space-y-2 border-t border-slate-100">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="block px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 font-medium">{l.label}</a>
              ))}
              <a href="/#contact" className="block px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 font-medium">상담신청</a>
            </div>
          )}
        </div>
      </nav>

      <main className="pt-16">
        <header className="bg-slate-900 text-white py-16 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-amber-400 font-medium tracking-[0.2em] text-sm uppercase mb-4">FAQ</p>
            <h1 className="text-3xl md:text-4xl font-bold font-serif">자주 묻는 질문</h1>
            <p className="mt-5 text-slate-300 text-lg">상담 전에 많이 물어보시는 내용을 모았습니다.</p>
          </div>
        </header>

        <section className="py-14 px-4">
          <div className="max-w-3xl mx-auto space-y-4">
            {FAQ_ITEMS.map((item, i) => (
              <details key={item.q} className="group bg-white rounded-xl border border-slate-200 shadow-sm open:shadow-md" open={i === 0}>
                <summary className="flex items-center justify-between cursor-pointer list-none p-6 font-bold text-slate-900 text-lg">
                  <span className="flex items-start">
                    <span className="text-amber-600 mr-3">Q.</span>{item.q}
                  </span>
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="px-6 pb-6 -mt-2 text-slate-600 leading-relaxed">
                  <p>{item.a}</p>
                  {item.link && (
                    <a href={item.link.href} className="inline-block mt-3 font-semibold text-amber-700 hover:text-amber-800">{item.link.label} →</a>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="pb-16 px-4">
          <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <p className="text-slate-700 mb-6">찾으시는 내용이 없다면 상담을 신청해 주세요.</p>
            <a href="/#contact" className="inline-block px-8 py-4 bg-slate-900 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors">1:1 세무상담 신청하기</a>
            <p className="mt-4 text-sm text-slate-500">전화 문의 <a href={`tel:${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`} className="font-semibold text-slate-700">{CONTACT_INFO.phone}</a></p>
          </div>
        </section>

        <p className="text-center text-xs text-slate-400 pb-10 px-4">
          최희열세무회계사무소 · 대표 세무사 최희열 | 답변은 일반적인 안내이며, 구체적인 내용은 개별 상황에 따라 달라질 수 있습니다.
        </p>
      </main>

      <Footer />

      <a href="https://pf.kakao.com/_vBlxjM" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#FEE500] hover:bg-[#FDD800] rounded-full shadow-lg transition-transform hover:scale-105" aria-label="카카오톡 상담하기">
        <MessageCircle className="w-7 h-7 text-[#3C1E1E]" fill="#3C1E1E" />
      </a>
    </div>
  );
};

export default FaqPage;
