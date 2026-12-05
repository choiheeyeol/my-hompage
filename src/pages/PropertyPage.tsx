import React from 'react';
import { MessageCircle, CheckCircle2, FileText, Home, Gift, Landmark, CalendarClock } from 'lucide-react';
import Footer from '../components/Footer';
import SiteNav from '../components/SiteNav';
import { CONTACT_INFO } from '../constants';

// 양도·상속·증여(재산제세) 세무 상담 안내 페이지 (/property/)
// 광고 규정: 결과를 약속하지 않고, 하는 일을 설명하는 방식으로 작성
// 공제 금액은 세법 개정에 따라 바뀌기 쉬워 일부러 적지 않음

const CONSULT_URL = '/?category=property#contact';

const TAXES = [
  {
    icon: Home,
    title: '양도소득세',
    sub: '부동산을 팔 때',
    items: [
      '1세대 1주택 비과세 등 비과세·감면 요건 검토',
      '취득가액, 필요경비 확인과 세액 계산',
    ],
    deadline: '양도일이 속한 달의 말일부터 2개월 이내 예정신고',
  },
  {
    icon: Gift,
    title: '증여세',
    sub: '재산을 무상으로 받을 때',
    items: [
      '증여재산공제 등 적용 가능한 공제 검토 (10년 이내 같은 사람에게 받은 증여는 합산)',
      '증여 시기와 방법에 따른 세금 부담 비교',
    ],
    deadline: '증여받은 날이 속한 달의 말일부터 3개월 이내',
  },
  {
    icon: Landmark,
    title: '상속세',
    sub: '재산을 물려받을 때',
    items: [
      '상속재산 파악과 평가, 공제 항목 검토',
      '상속인 간 재산 분할에 따른 세무 사항 안내',
    ],
    deadline: '상속개시일이 속한 달의 말일부터 6개월 이내',
  },
];

const WHEN = [
  '집이나 땅을 팔 계획이 있는 경우 (계약 전)',
  '자녀에게 재산을 증여하려는 경우',
  '부모님 재산의 상속을 미리 준비하려는 경우',
  '이미 상속이 시작되어 신고 기한이 다가오는 경우',
];

const DOCUMENTS = ['등기부등본', '매매계약서 (취득·양도)', '가족관계증명서', '재산 목록'];

const PropertyPage: React.FC = () => (
  <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-500 selection:text-white">
    <SiteNav current="/property/" consultHref={CONSULT_URL} />

    <main className="pt-16">
      <header className="bg-slate-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-amber-400 font-medium tracking-[0.2em] text-sm uppercase mb-4">Capital Gains · Gift · Inheritance Tax</p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight font-serif">양도·상속·증여 세무 상담</h1>
          <p className="mt-6 text-xl md:text-2xl text-amber-200 font-semibold">재산을 옮기기 전에, 세금을 먼저 확인하세요.</p>
          <p className="mt-6 text-slate-300 text-lg leading-relaxed">
            부동산을 팔거나, 가족에게 재산을 물려주거나 증여할 때는 시기와 방법에 따라 세금 부담이 달라질 수 있습니다.
            최희열세무회계사무소는 적용 가능한 비과세·공제·감면 요건을 검토하고, 신고 절차를 안내해 드립니다.
          </p>
          <a href={CONSULT_URL} className="inline-block mt-10 px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white text-lg font-semibold rounded-sm transition-colors shadow-lg">
            양도·상속·증여 상담 신청하기
          </a>
        </div>
      </header>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 text-center">세목별 검토 내용</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {TAXES.map(({ icon: Icon, title, sub, items, deadline }) => (
              <article key={title} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-7 flex flex-col">
                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                <p className="text-slate-500 mb-5">{sub}</p>
                <ul className="space-y-3 flex-grow">
                  {items.map((it) => (
                    <li key={it} className="flex items-start text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-amber-600 mr-2 shrink-0 mt-0.5" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 pt-5 border-t border-slate-100 flex items-start text-sm text-slate-600">
                  <CalendarClock className="w-4 h-4 text-amber-600 mr-2 shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong className="text-slate-800">신고 기한</strong> · {deadline}</span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3 text-center">미리 상담하면 좋은 경우</h2>
          <p className="text-center text-slate-500 mb-8">재산을 이전하기 전에 검토할수록 확인할 수 있는 선택지가 많아집니다.</p>
          <ul className="grid md:grid-cols-2 gap-4">
            {WHEN.map((w) => (
              <li key={w} className="flex items-start p-5 rounded-xl bg-slate-50 border border-slate-100 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-amber-600 mr-3 shrink-0 mt-0.5" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50">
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
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <p className="text-slate-700 mb-6 leading-relaxed">
              현재 상황을 남겨주시면 내용을 확인한 후<br />상담 진행 방법을 안내해 드립니다.
            </p>
            <a href={CONSULT_URL} className="inline-block w-full px-6 py-4 bg-slate-900 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors">
              양도·상속·증여 상담 신청하기
            </a>
            <p className="mt-4 text-sm text-slate-500">전화 문의 <a href={`tel:${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}`} className="font-semibold text-slate-700">{CONTACT_INFO.phone}</a></p>
          </div>
        </div>
      </section>

      <p className="text-center text-xs text-slate-400 py-10 px-4">
        최희열세무회계사무소 · 대표 세무사 최희열 | 신고 기한과 공제 요건은 세법 개정이나 개별 상황에 따라 달라질 수 있습니다.
      </p>
    </main>

    <Footer />

    <a href="https://pf.kakao.com/_vBlxjM" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#FEE500] hover:bg-[#FDD800] rounded-full shadow-lg transition-transform hover:scale-105" aria-label="카카오톡 상담하기">
      <MessageCircle className="w-7 h-7 text-[#3C1E1E]" fill="#3C1E1E" />
    </a>
  </div>
);

export default PropertyPage;
