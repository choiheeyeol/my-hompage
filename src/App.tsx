import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import Header from './components/Header';
import CoreValues from './components/CoreValues';
import Introduction from './components/Introduction';
import Services from './components/Services';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-500 selection:text-white">
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm" aria-label="주요 네비게이션">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
               <span className="font-serif text-lg md:text-xl font-bold text-slate-900 tracking-tight cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                 <span className="text-amber-600">최희열</span> 세무회계사무소
               </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-7 whitespace-nowrap">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">홈</button>
              <button onClick={() => scrollToSection('introduction')} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">세무사 소개</button>
              <button onClick={() => scrollToSection('services')} className="text-slate-600 hover:text-amber-600 transition-colors font-medium">서비스</button>
              <a href="/property/" className="text-slate-600 hover:text-amber-600 transition-colors font-medium">양도·상속·증여</a>
              <a href="/closure/" className="text-slate-600 hover:text-amber-600 transition-colors font-medium">폐업·사업정리</a>
              <a href="/faq/" className="text-slate-600 hover:text-amber-600 transition-colors font-medium">자주 묻는 질문</a>
              <button onClick={() => scrollToSection('contact')} className="px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">상담신청</button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-slate-600 hover:text-amber-600 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="메뉴 열기/닫기"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 space-y-2 border-t border-slate-100">
              <button onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">홈</button>
              <button onClick={() => scrollToSection('introduction')} className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">세무사 소개</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">서비스</button>
              <a href="/property/" className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">양도·상속·증여</a>
              <a href="/closure/" className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">폐업·사업정리</a>
              <a href="/faq/" className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">자주 묻는 질문</a>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-slate-600 hover:text-amber-600 hover:bg-slate-50 transition-colors font-medium">상담신청</button>
            </div>
          )}
        </div>
      </nav>

      <main className="pt-16">
        <Header />
        <CoreValues />
        <div id="introduction">
          <Introduction />
        </div>
        <div id="services">
          <Services />
        </div>
        <ContactCTA />
      </main>
      
      <Footer />
    
      {/* 카카오톡 상담 플로팅 버튼 */}
      <a
        href="https://pf.kakao.com/_vBlxjM"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#FEE500] hover:bg-[#FDD800] rounded-full shadow-lg transition-transform hover:scale-105"
        aria-label="카카오톡 상담하기"
      >
        <MessageCircle className="w-7 h-7 text-[#3C1E1E]" fill="#3C1E1E" />
      </a>
    </div>
  );
};

export default App;