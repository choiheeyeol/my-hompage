import React, { useState } from 'react';
import { Menu, X, MessageCircle, CheckCircle2, FileText, ChevronRight, Info } from 'lucide-react';
import Footer from '../components/Footer';
import { CONTACT_INFO } from '../constants';

// 폐업·사업정리 세무 컨설팅 안내 페이지 (/closure/)
// 광고 규정: 결과를 약속하지 않고, 하는 일을 설명하는 방식으로 작성

const CONSULT_URL = '/?category=closure#contact';

const TARGETS = [
  '폐업을 고민하고 있지만 무엇부터 해야 할지 모르는 분',
  '이미 폐업 신고를 했지만 남은 세금 신고가 걱정되는 분',
  '사업을 정리하고 재창업이나 업종 전환을 준비하는 분',
];

const CHECKLIST = [
  { title: '폐업 신고', desc: '세무서 또는 홈택스에 폐업 사실을 신고합니다.' },
  { title: '부가가치세 확정신고', desc: '폐업일이 속한 달의 다음 달 25일까지 신고합니다.' },
  { title: '남은 재고·사업용 자산', desc: '폐업할 때 남아 있는 재고나 시설에는 부가가치세가 과세될 수 있어 미리 검토가 필요합니다.' },
  { title: '종합소득세 신고', desc: '폐업한 해의 소득은 다음 해 5월에 신고합니다.' },
  { title: '직원이 있었다면', desc: '원천세 신고와 4대보험 정리가 함께 필요합니다.' },
  { title: '미신고·체납 점검', desc: '남아 있는 신고 누락이나 체납이 없는지 확인합니다.' },
];

const STEPS = ['상담 신청', '사업 현황 확인', '세무 사항 검토', '신고 대행 및 안내', '사후 일정 안내'];

const DOCUMENTS = ['사업자등록증', '최근 부가가치세 신고서', '재고·시설 현황', '직원 현황 (있는 경우)'];

const ClosurePage: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: '홈' },
    { href: '/#introduction', label: '세무사 소개' },
    { href: '/#services', label: '서비스' },
    { href: '/closure/', label: '폐업·사업정리' },
    { href: '/faq/', label: '자주 묻는 질문' },
  ];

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
                <a key={l.href} href={l.href} className={`transition-colors font-medium ${l.href === '/closure/' ? 'text-amber-600' : 'text-slate-600 hover:text-amber-600'}`}>{l.label}</a>
              ))}
              <a href={CONSULT_URL} className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">상담신청</a>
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
              <a href={CONSULT_URL} className="block px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 font-medium">상담신청</a>
            </div>
          )}
        </div>
      </nav>

      <main className="pt-16">
        {/* 상단 소개 */}
        <header className="bg-slate-900 text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-amber-400 font-medium tracking-[0.2em] text-sm uppercase mb-4">Business Closure Tax Consulting</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight font-serif">폐업·사업정리 세무 컨설팅</h1>
            <p className="mt-6 text-xl md:text-2xl text-amber-200 font-semibold">폐업, 사업자등록 정리로 끝나지 않습니다.</p>
            <p className="mt-6 text-slate-300 text-lg leading-relaxed">
              폐업 전후에는 부가가치세, 종합소득세, 남은 재고와 사업용 자산 처리 등 챙겨야 할 세무 일정이 이어집니다.
              최희열세무회계사무소는 사업정리 과정의 세무 사항을 함께 검토하고, 필요한 신고 절차를 안내해 드립니다.
            </p>
            <a href={CONSULT_URL} className="inline-block mt-10 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white text-lg font-semibold rounded-sm transition-colors shadow-lg">
              폐업·사업정리 상담 신청하기
            </a>
          </div>
        </header>

        {/* 이런 분께 필요합니다 */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">이런 분께 필요합니다</h2>
            <ul className="grid md:grid-cols-3 gap-4">
              {TARGETS.map((t) => (
                <li key={t} className="flex items-start p-5 rounded-xl bg-slate-50 border border-slate-100 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-amber-600 mr-3 shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 확인해야 할 세무 사항 */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 text-center">폐업 시 확인해야 할 세무 사항</h2>
            <p className="text-center text-slate-500 mb-10">사업 형태와 상황에 따라 필요한 신고는 달라질 수 있습니다.</p>
            <ol className="grid md:grid-cols-2 gap-5">
              {CHECKLIST.map((c, i) => (
                <li key={c.title} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex">
                  <span className="w-9 h-9 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center shrink-0 mr-4">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{c.title}</h3>
                    <p className="text-slate-600 mt-1 leading-relaxed">{c.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 진행 절차 */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 text-center">상담 진행 절차</h2>
            <ol className="flex flex-col md:flex-row items-stretch md:items-center justify-center gap-3">
              {STEPS.map((s, i) => (
                <React.Fragment key={s}>
                  <li className="flex-1 text-center px-4 py-5 rounded-xl border border-slate-200 bg-slate-50">
                    <span className="block text-amber-600 font-bold text-sm mb-1">STEP {i + 1}</span>
                    <span className="font-semibold text-slate-900">{s}</span>
                  </li>
                  {i < STEPS.length - 1 && <ChevronRight className="hidden md:block w-6 h-6 text-slate-300 shrink-0" aria-hidden="true" />}
                </React.Fragment>
              ))}
            </ol>
          </div>
        </section>

        {/* 정부 재기지원사업 안내 */}
        <section className="py-16 px-4 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">정부 재기지원사업 안내</h2>
            <p className="text-slate-300 text-lg leading-relaxed text-center">
              소상공인 사업정리 컨설팅 수행 경험을 바탕으로, 폐업과 재기를 돕는 정부 지원사업 정보를 안내해 드립니다.
              지원 대상과 신청 요건은 <strong className="text-amber-300">해당 연도 공고</strong>에 따라 달라지므로 신청 전에 꼭 확인이 필요합니다.
            </p>
            <p className="mt-6 flex items-start justify-center text-sm text-slate-400">
              <Info className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
              법률 및 채무조정 관련 사항은 해당 분야의 자격을 갖춘 전문가 또는 기관을 안내해 드립니다.
            </p>
          </div>
        </section>

        {/* 준비 자료 + 상담 */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-5">상담 시 준비하시면 좋은 자료</h2>
              <ul className="space-y-3">
                {DOCUMENTS.map((d) => (
                  <li key={d} className="flex items-center text-slate-700">
                    <FileText className="w-5 h-5 text-amber-600 mr-3 shrink-0" />{d}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">자료가 없어도 상담 신청은 가능합니다.</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center">
              <p className="text-slate-700 mb-6 leading-relaxed">
                현재 상황을 남겨주시면 내용을 확인한 후<br />상담 진행 방법을 안내해 드립니다.
              </p>
              <a href={CONSULT_URL} className="inline-block w-full px-6 py-4 bg-slate-900 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors">
                폐업·사업정리 상담 신청하기
              </a>
              <p className="mt-4 text-sm text-slate-500">전화 문의 <a href={`tel:${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`} className="font-semibold text-slate-700">{CONTACT_INFO.phone}</a></p>
            </div>
          </div>
        </section>

        <p className="text-center text-xs text-slate-400 pb-10 px-4">
          최희열세무회계사무소 · 대표 세무사 최희열 | 신고 기한 등은 일반적인 기준이며, 세법 개정이나 개별 상황에 따라 달라질 수 있습니다.
        </p>
      </main>

      <Footer />

      <a href="https://pf.kakao.com/_vBlxjM" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#FEE500] hover:bg-[#FDD800] rounded-full shadow-lg transition-transform hover:scale-105" aria-label="카카오톡 상담하기">
        <MessageCircle className="w-7 h-7 text-[#3C1E1E]" fill="#3C1E1E" />
      </a>
    </div>
  );
};

export default ClosurePage;
