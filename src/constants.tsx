import { Shield, TrendingUp, Handshake, Calculator, FileText, Scale, Building2 } from 'lucide-react';
import { CoreValue, CareerItem, ServiceItem } from './types';

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'customized',  // 추가
    title: "맞춤형 솔루션",
    description: "고객의 업종과 상황을 정밀 분석하여 상황에 맞는 절세 방안을 수립합니다. 획일화된 처리가 아닌 1:1 맞춤 컨설팅을 제공합니다.",
    icon: Calculator,
  },
  {
    id: 'crisis-management',  // 추가
    title: "위기 극복 컨설팅 전문",
    description: "소상공인 선제 지원, 사업 정리 및 창업 멘토링 등 다년간의 정부 사업 컨설팅 노하우로 고객의 위기 극복을 돕습니다.",
    icon: Shield,
  },
  {
    id: 'partnership',  // 추가
    title: "신뢰의 파트너십",
    description: "단순한 세무 대리를 넘어 사업의 시작부터 성장, 그리고 정리까지 함께하는 든든한 비즈니스 파트너가 되어드립니다.",
    icon: Handshake,
  },
];

export const CAREER_HISTORY: CareerItem[] = [
  { id: 'current', period: "2005 - 현재",
    description: "최희열세무회계사무소 대표 세무사 (사업 생애주기별 컨설팅 전문)" },
  { id: 'seoul', period: "2023 - 현재",
    description: "서울신용보증재단 위기 소상공인 조기 발굴 및 선제 지원 등 경영개선 컨설팅 수행" },
  { id: 'semas', period: "2018 - 현재",
    description: "소상공인시장진흥공단 사업정리 컨설턴트" },
  { id: 'mentor', period: "2018 - 2020",
    description: "창업진흥원 예비창업패키지 전담 멘토" },
  { id: 'advisor', period: "2009 - 2013",
    description: "한국세무사회·중부지방세무사회 중소기업위원회 자문위원 (위촉직)" },
  { id: 'land', period: "2005 - 2009",
    description: "토지보상 등의 세무 업무 수행" },
  { id: 'cert', period: "2004",
    description: "세무사 자격 취득 및 전문 세무 서비스 개시" },
];

export const SERVICES: ServiceItem[] = [
  // 1. 기장 대리 및 세무 신고 (유지)
  {
    id: 'bookkeeping',  // 추가
    title: "기장 대리 및 세무 신고",
    benefit: "정확한 장부와 기한 내 신고로 가산세 위험을 줄이고, 사업에 집중하실 수 있도록 돕습니다.",
    description: "정확한 장부 작성을 통해 가산세 발생 위험을 줄이고, 법인세·소득세 등 각종 세금을 기한 내 정확하게 신고합니다.",
    features: ["복식부기 장부 작성", "부가가치세 신고", "원천세 신고 및 지급명세서 제출"],
    detailLink: { href: "/bookkeeping/", label: "기장대리·세무신고 자세히 보기" },
  },
  // 2. 세무 조정 및 기업 재무 진단 (내용 최종 대체)
  {
    id: 'tax-adjustment',  // 추가
    title: "세무 조정 및 기업 재무 진단",
    benefit: "합법적인 절세 방안을 제시하고, 결산 및 조정 과정을 통해 기업의 재무 건전성을 확보합니다.",
    description: "기업의 재무 상태를 분석하여 세무 리스크를 사전에 진단하며, 세법에 근거한 조정 및 신고를 통해 적정한 세무 신고를 지원합니다.",
    features: [
      "법인세/소득세 세무조정 및 신고",
      "창업 중소기업 세액감면 검토 및 신청 대리",
      // 최종 대체: 4대 보험 및 인건비 관리 항목 추가
      "4대 보험 및 인건비 관리 컨설팅 (대표자 급여, 상여, 퇴직금 등 포함)" 
    ],
  },
  // 3. 재산제세 (양도·상속·증여) (유지)
  {
    id: 'property-tax',  // 추가
    title: "재산제세 (양도·상속·증여)",
    benefit: "자산 이동 시 발생하는 세금을 세법 테두리 안에서 줄일 수 있도록 맞춤형 플랜을 수립하고 실행합니다.",
    description: "부동산 등 자산 이동과 승계 시 발생하는 복잡한 세금을 사전에 정확히 진단하고, 고객 맞춤형 절세 방안을 수립하여 실행합니다.",
    features: [
      "[양도] 양도소득세 비과세/감면 요건 검토 및 절세 전략 수립",
      "[증여] 증여세 신고 및 공제/감면 전략 수립 및 사전 계획 수립",
      "[상속] 상속세 절세 플랜 수립, 재산 평가 및 상속세 준비 절차 관리"
    ],
    detailLink: { href: "/property/", label: "양도·상속·증여 세무 상담 자세히 보기" },
  },
  // 4. 사업 생애주기 및 위기 관리 컨설팅 (유지)
  {
    id: 'lifecycle',  // 추가
    title: "사업 생애주기 및 위기 관리 컨설팅",
    benefit: "사업의 시작과 위기 관리 전반에 걸쳐 컨설팅 전문 노하우를 제공하며, 안정적인 경영 환경을 구축합니다.",
    description: "사업 운영 전반의 재무 상태를 진단하여 상황에 맞는 세무 전략을 수립하고, 위기 상황에 대한 맞춤형 해결 방안을 제공합니다.",
    features: [
      "창업 및 사업 구조(개인/법인 전환) 컨설팅", 
      "소상공인 사업 정리 컨설팅 다수 수행 및 폐업 관련 세무 컨설팅",
      "서울신용보증재단 위탁 사업 연계를 통한 경영 안정화 지원", 
    ],
    detailLink: { href: "/closure/", label: "폐업·사업정리 세무 컨설팅 자세히 보기" },
  },
];

export const MAP_URL = "https://map.kakao.com/?urlX=438823.0000000013&urlY=1119971.000000001&urlLevel=3&itemId=8114559&q=%EC%B5%9C%ED%9D%AC%EC%97%B4%EC%84%B8%EB%AC%B4%ED%9A%8C%EA%B3%84%EC%82%AC%EB%AC%B4%EC%86%8C&srcid=8114559&map_type=TYPE_MAP";

export const CONTACT_INFO = {
  phone: "0507-1407-2553",
  email: "info@choiheeyeoltax.com",
  address: "인천광역시 계양구 계양대로 82, 201호(작전동.덕영빌딩)",
  fax: "032-555-2597"
};
