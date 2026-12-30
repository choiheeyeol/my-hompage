import React from 'react';
import { MessageCircle, MapPin, Clock, Phone, Mail, Scale, TrendingUp } from 'lucide-react';
import Footer from '../components/Footer';
import SiteNav from '../components/SiteNav';
import { CAREER_HISTORY, CAREER_NOTE, CONTACT_INFO, MAP_URL } from '../constants';

// 세무사 소개 페이지 (/about/): 인사말, 브랜드(인온SB) 이야기, 약력, 오시는 길
// 얼굴 사진은 도용 우려로 넣지 않음

const AboutPage: React.FC = () => (
  <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-500 selection:text-white">
    <SiteNav current="/about/" />

    <main className="pt-16">
      <header className="bg-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <img src="/logo.png" alt="SB(Success & Balance) 로고" width={112} height={112} className="mx-auto w-28 h-28 object-contain mb-6" />
          <p className="text-amber-400 font-medium tracking-[0.2em] text-sm uppercase mb-3">세무회계 인온SB</p>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">납세자의 정당한 권리, 합리적인 세무회계</h1>
          <p className="mt-6 text-slate-300 text-lg">최희열세무회계사무소 · 대표 세무사 최희열</p>
        </div>
      </header>

      {/* 인사말 */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">인사말</h2>
          <div className="text-slate-700 text-lg leading-loose space-y-5">
            <p>안녕하십니까, 대표 세무사 최희열입니다.</p>
            <p>
              <strong className="text-slate-900">SB는 성공(Success)과 균형(Balance)의 머리글자</strong>입니다.
              고객의 사업과 삶, 그 균형을 소중히 여기겠습니다.
            </p>
            <p>
              <strong className="text-slate-900">'납세자의 정당한 권리, 합리적인 세무회계'</strong>라는 원칙 아래,
              고객이 세법에 따라 누릴 수 있는 권리를 꼼꼼히 확인하고 합리적인 방법으로 세무 업무를 처리하겠습니다.
            </p>
            <p>
              2004년 세무사 자격 취득 이후 쌓아 온 실무 경험과 소상공인 컨설팅 경험을 바탕으로,
              사업의 시작부터 성장, 그리고 정리까지 함께하겠습니다.
            </p>
            <p className="text-right font-semibold text-slate-900 pt-2">대표 세무사 최희열 드림</p>
          </div>
        </div>
      </section>

      {/* SB의 의미 */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 text-center">SB에 담은 뜻</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
              <TrendingUp className="w-9 h-9 text-amber-600 mb-4" aria-hidden="true" />
              <h3 className="text-xl font-bold text-slate-900">S · Success <span className="text-slate-400 font-medium">성공</span></h3>
              <p className="mt-3 text-slate-600 leading-relaxed">사업의 시작과 성장 과정에서 필요한 세무 관리를 함께합니다.</p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
              <Scale className="w-9 h-9 text-amber-600 mb-4" aria-hidden="true" />
              <h3 className="text-xl font-bold text-slate-900">B · Balance <span className="text-slate-400 font-medium">균형</span></h3>
              <p className="mt-3 text-slate-600 leading-relaxed">사업과 삶의 균형을 생각하며, 세법에 근거한 합리적인 방법을 찾습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 약력 */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">주요 약력</h2>
          <ol className="relative border-l-2 border-amber-200 ml-3 space-y-7">
            {CAREER_HISTORY.map((item) => (
              <li key={item.id} className="ml-6">
                <span className="absolute -left-[9px] mt-1.5 w-4 h-4 rounded-full bg-amber-500 border-2 border-white" aria-hidden="true" />
                <p className="font-bold text-amber-700">{item.period}</p>
                <p className="text-slate-700 mt-1">{item.description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 bg-amber-50 border border-amber-200 rounded-xl p-5 text-slate-700 leading-relaxed">{CAREER_NOTE}</p>
        </div>
      </section>

      {/* 오시는 길 */}
      <section id="location" className="py-16 px-4 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">오시는 길</h2>
          <ul className="grid md:grid-cols-2 gap-5">
            <li className="flex items-start bg-slate-800 rounded-xl p-6 border border-slate-700">
              <MapPin className="w-6 h-6 text-amber-400 mr-3 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">주소</p>
                <p className="text-slate-300 mt-1">{CONTACT_INFO.address}</p>
                <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-amber-400 font-semibold hover:text-amber-300">카카오맵에서 보기 →</a>
              </div>
            </li>
            <li className="flex items-start bg-slate-800 rounded-xl p-6 border border-slate-700">
              <Clock className="w-6 h-6 text-amber-400 mr-3 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">운영 시간</p>
                <p className="text-slate-300 mt-1">영업시간 평일 09:00 - 17:30</p>
                <p className="text-slate-300">상담 가능 시간 평일 10:00 - 17:00</p>
                <p className="text-slate-400 text-sm mt-2">상담은 사무소 방문 상담을 원칙으로 합니다.</p>
              </div>
            </li>
            <li className="flex items-start bg-slate-800 rounded-xl p-6 border border-slate-700">
              <Phone className="w-6 h-6 text-amber-400 mr-3 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">전화</p>
                <a href={`tel:${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`} className="text-slate-300 mt-1 block hover:text-white">{CONTACT_INFO.phone}</a>
              </div>
            </li>
            <li className="flex items-start bg-slate-800 rounded-xl p-6 border border-slate-700">
              <Mail className="w-6 h-6 text-amber-400 mr-3 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">이메일</p>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-300 mt-1 block hover:text-white">{CONTACT_INFO.email}</a>
              </div>
            </li>
          </ul>
          <div className="text-center mt-10">
            <a href="/#contact" className="inline-block px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white text-lg font-semibold rounded-sm transition-colors">1:1 세무상담 신청하기</a>
          </div>
        </div>
      </section>
    </main>

    <Footer />

    <a href="https://pf.kakao.com/_vBlxjM" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#FEE500] hover:bg-[#FDD800] rounded-full shadow-lg transition-transform hover:scale-105" aria-label="카카오톡 상담하기">
      <MessageCircle className="w-7 h-7 text-[#3C1E1E]" fill="#3C1E1E" />
    </a>
  </div>
);

export default AboutPage;
