import React from 'react';
import { MessageCircle, CheckCircle2, FileText, BookOpen, Receipt, User, Building2, Wallet, ShieldCheck, Store } from 'lucide-react';
import Footer from '../components/Footer';
import SiteNav from '../components/SiteNav';
import { CONTACT_INFO } from '../constants';

// 기장대리·세무신고 안내 페이지 (/bookkeeping/)
// 광고 규정: 결과를 약속하지 않고, 하는 일을 설명하는 방식으로 작성

const CONSULT_URL = '/?category=bookkeeping#contact';

const SERVICES = [
  { icon: BookOpen, title: '기장대리', desc: '매출·매입 증빙 정리와 복식부기 장부 작성' },
  { icon: Receipt, title: '부가가치세 신고', desc: '일반과세자·간이과세자 신고' },
  { icon: User, title: '종합소득세 신고', desc: '개인사업자 소득 신고' },
  { icon: Building2, title: '법인세 신고', desc: '결산과 세무조정' },
  { icon: Wallet, title: '원천세 신고', desc: '직원 급여와 사업소득 지급 시 원천징수 신고, 지급명세서 제출' },
  { icon: ShieldCheck, title: '4대보험 관리', desc: '직원 채용·퇴사에 따른 취득·상실 신고 등 4대보험 업무' },
  { icon: Store, title: '사업장현황신고', desc: '면세사업자 연 1회 신고' },
];

const SCHEDULE = [
  { when: '매월 10일', what: '원천세 신고·납부' },
  { when: '1월 25일', what: '부가가치세 확정신고 (일반과세자 하반기, 간이과세자 연간)' },
  { when: '2월 10일', what: '면세사업자 사업장현황신고' },
  { when: '3월 말', what: '법인세 신고' },
  { when: '5월 말', what: '종합소득세 신고 (성실신고확인 대상은 6월 말)' },
  { when: '7월 25일', what: '부가가치세 확정신고 (일반과세자 상반기)' },
];

const TARGETS = [
  '사업을 새로 시작해 장부 작성과 신고가 처음인 분',
  '매출이 늘어 직접 신고하기 어려워진 분',
  '직원을 채용해 급여와 4대보험 관련 신고가 필요한 분',
];

const DOCUMENTS = [
  '사업자등록증',
  '최근 부가가치세·종합소득세 신고서',
  '매출·매입 자료 (카드·현금영수증·세금계산서)',
  '직원 현황 (있는 경우)',
];

const BookkeepingPage: React.FC = () => (
  <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-500 selection:text-white">
    <SiteNav current="/bookkeeping/" consultHref={CONSULT_URL} />

    <main className="pt-16">
      <header className="bg-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-medium tracking-[0.2em] text-sm uppercase mb-4">Bookkeeping &amp; Tax Filing</p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight font-serif">기장대리·세무신고</h1>
          <p className="mt-6 text-xl md:text-2xl text-amber-200 font-semibold">장부와 신고는 정확하게, 사업에는 더 집중하실 수 있도록.</p>
          <p className="mt-6 text-slate-300 text-lg leading-relaxed">
            사업 관련 증빙과 거래내역을 검토해 장부를 작성하고, 신고 기한과 관련 법령에 따라 세무신고 업무를 수행합니다.
            신고 누락이나 오류로 생길 수 있는 세무상 위험을 미리 점검합니다.
          </p>
          <a href={CONSULT_URL} className="inline-block mt-10 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white text-lg font-semibold rounded-sm transition-colors shadow-lg">
            기장·세무신고 상담 신청하기
          </a>
        </div>
      </header>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 text-center">이런 업무를 합니다</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
                <div className="w-11 h-11 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
                <p className="text-slate-600 mt-1 leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 text-center">주요 세무 일정</h2>
          <p className="text-center text-slate-500 mb-8">12월 결산 기준</p>
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-3 w-32 font-semibold">시기</th>
                  <th scope="col" className="px-5 py-3 font-semibold">신고</th>
                </tr>
              </thead>
              <tbody>
                {SCHEDULE.map((s, i) => (
                  <tr key={s.when} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                    <td className="px-5 py-4 font-bold text-amber-700 whitespace-nowrap">{s.when}</td>
                    <td className="px-5 py-4 text-slate-700">{s.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate-500 leading-relaxed">
            ※ 법인은 4월·10월에 부가가치세 예정신고가 있고, 원천세 반기납부 승인을 받은 경우 일정이 달라집니다.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">이런 분께 필요합니다</h2>
          <ul className="grid md:grid-cols-3 gap-4">
            {TARGETS.map((t) => (
              <li key={t} className="flex items-start p-5 rounded-xl bg-white border border-slate-100 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-amber-600 mr-3 shrink-0 mt-0.5" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
              기장·세무신고 상담 신청하기
            </a>
            <p className="mt-4 text-sm text-slate-500">전화 문의 <a href={`tel:${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`} className="font-semibold text-slate-700">{CONTACT_INFO.phone}</a></p>
          </div>
        </div>
      </section>

      <p className="text-center text-xs text-slate-400 py-10 px-4">
        최희열세무회계사무소 · 대표 세무사 최희열 | 신고 기한은 일반적인 기준이며, 사업 형태와 세법 개정에 따라 달라질 수 있습니다.
      </p>
    </main>

    <Footer />

    <a href="https://pf.kakao.com/_vBlxjM" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#FEE500] hover:bg-[#FDD800] rounded-full shadow-lg transition-transform hover:scale-105" aria-label="카카오톡 상담하기">
      <MessageCircle className="w-7 h-7 text-[#3C1E1E]" fill="#3C1E1E" />
    </a>
  </div>
);

export default BookkeepingPage;
