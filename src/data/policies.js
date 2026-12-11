// Curated event records, NOT a consolidated statement of current law.
// Dates are explicit; a proposal never acquires an effective date automatically.
export const REVIEWED_AT = "2026-10-05";
const INITIAL_REVIEWED_AT = "2026-09-27";
export const CATEGORIES = ["전체", "대출 규제", "정책대출", "공급·청약", "세금", "전월세"];
const fsc = (id) => `https://www.fsc.go.kr/no010101/${id}`;
const molit = (id) => `https://www.molit.go.kr/USR/NEWS/m_71/dtl.jsp?id=${id}`;
const source = (agency, url, title, verification = "공식 본문 대조") => ({ agency, url, title, verification });
const financial = (id, title) => source("금융위원회", fsc(id), title);
const housing = (id, title) => source("국토교통부", molit(id), title, "공식 게시정보·검색 색인 대조 / 첨부 재확인 필요");

export const POLICIES = [
  {
    id: "2017-ltv", announced: "2017-08-23", effective: null, effectiveNote: "8.2 대책 후속 감독규정 개정 / 경과규정 별도", category: "대출 규제", scope: "규제지역", regions: ["서울", "경기·인천", "비수도권"], stage: "개정 이력", series: "ltv",
    title: "8.2 대책 후속, 규제지역 LTV·DTI 강화", summary: "투기지역과 투기과열지구의 담보대출 기준을 강화하고, 서민·실수요자 예외를 두었습니다.",
    changes: [{ label: "담보·소득 기준", before: "지역·차주 조건별 기존 기준", after: "LTV·DTI 각각 40%" }, { label: "실수요자 예외", before: "기존 우대요건 적용", after: "요건 충족 시 각각 10%p 완화" }],
    audience: "당시 투기지역·투기과열지구 주택담보대출 차주", caution: "2017년 개정 이력입니다. 40%를 현재의 모든 지역·차주에게 적용하면 안 됩니다. 계약·청약 시점에 따른 경과규정이 있습니다.",
    sources: [source("금융위원회", fsc("72791"), "8.2 주택시장 안정화 방안 관련 5개 감독규정 개정", "공식 검색 색인 대조")],
  },
  {
    id: "2018-market", announced: "2018-09-13", effective: null, effectiveNote: "세제·금융·공급 과제별 시행 시점 상이", category: "대출 규제", scope: "규제지역 중심", regions: ["서울", "경기·인천", "비수도권"], stage: "발표 이력", series: "ltv", previousId: "2017-ltv",
    title: "9.13 대책, 보유 주택 수에 따른 금융규제", summary: "지역뿐 아니라 보유 주택 수와 실거주 목적을 구분해 대출규제를 강화하는 대책을 발표했습니다.",
    changes: [{ label: "규제 판단", before: "지역 중심의 금융규제", after: "주택 수·실거주 목적도 구분" }, { label: "정책 범위", before: "기존 주택시장 관리", after: "다주택자 금융·세제 규제 강화" }],
    audience: "당시 주택 보유자와 규제지역 주택 구입 예정자", caution: "발표 방향을 정리한 기록입니다. 세율·대출금액을 현재 계산에 사용하지 않으며, 개별 적용은 당시 시행규정과 경과조치를 확인해야 합니다.",
    sources: [source("금융위원회", "https://www.fsc.go.kr/fsc020401/36532", "주택시장 안정대책 관련 금융위원장 발언", "공식 검색 색인 대조")],
  },
  {
    id: "2019-high-price", announced: "2019-12-16", effective: null, effectiveNote: "세부 시행일·경과조치 원문 재확인 필요", category: "대출 규제", scope: "투기지역·투기과열지구", regions: ["서울", "경기·인천", "비수도권"], stage: "당시 시행", series: "ltv", previousId: "2018-market",
    title: "12.16 대책, 15억 초과 아파트 주담대 제한", summary: "투기지역·투기과열지구의 시가 15억원 초과 아파트에 대해 주택 구입용 담보대출을 금지했습니다.",
    changes: [{ label: "15억 초과 아파트", before: "기존 담보인정비율 내 대출", after: "해당 지역 구입용 주담대 금지" }],
    audience: "당시 해당 지역 초고가 아파트 구입 차주", caution: "과거 제도입니다. 이후 완화·개편된 기준이 있으므로 지금의 대출 가능 여부를 이 기록으로 판단하지 마세요.",
    sources: [source("금융위원회", "https://www.fsc.go.kr/po010101/74032", "주택시장 안정화 방안 관련 금융권 간담회", "공식 검색 색인 대조")],
  },
  {
    id: "2020-lease", announced: "2020-07-31", effective: "2020-07-31", effectiveNote: "개정 주택임대차보호법 시행", category: "전월세", scope: "전국", regions: ["전국"], stage: "당시 시행", series: "lease",
    title: "계약갱신요구권과 전월세상한제 도입", summary: "임차인의 계약갱신 요구와 갱신 시 임대료 증액 한도에 관한 제도가 도입됐습니다.",
    changes: [{ label: "계약갱신", before: "법정 갱신요구권 도입 전", after: "1회 갱신 요구, 2년 보장" }, { label: "갱신 임대료", before: "새 제도 도입 전", after: "증액 상한 5% / 조례 확인" }],
    audience: "주택 임대인·임차인", caution: "갱신 거절 사유와 행사 기간, 기존 계약의 적용 관계는 별도입니다. 최초 도입 이력이며 현행 조문을 함께 확인하세요.",
    sources: [source("국토교통부 / 마이홈", "https://www.myhome.go.kr/hws/portal/bbs/selectBoardPressDetailView.do?bbsId=BBST03&nttId=1491", "주택임대차보호법 개정 시행 안내", "공식 검색 색인 대조"), source("국토교통부 / 국가법령정보센터", "https://www.law.go.kr/LSW/cgmExpcInfoP.do?cgmExpcDatSeq=10688&mode=2&ofiClsCd=350102", "2020년 주택임대차보호법 해설: 갱신 임대료 및 시행일")],
  },
  {
    id: "2021-dsr-plan", announced: "2021-04-29", effective: null, effectiveNote: "단계별 확대 계획 / 후속 일정 변경 있음", category: "대출 규제", scope: "전국", regions: ["전국"], stage: "발표 이력", series: "dsr",
    title: "가계부채 관리방안, 차주단위 DSR 확대 계획", summary: "상환능력에 기반한 대출 관행을 정착시키기 위한 가계부채 관리방안을 의결했습니다.",
    changes: [{ label: "심사 방향", before: "제한된 차주단위 DSR 적용", after: "차주단위 적용 단계적 확대" }],
    audience: "주택담보대출·신용대출 이용자", caution: "4월 계획의 일정은 10월 강화방안에서 앞당겨졌습니다. 원래 계획과 실제 후속 시행을 구분하세요.",
    sources: [financial("75831", "가계부채 관리방안 발표")],
  },
  {
    id: "2021-dsr-advance", announced: "2021-10-26", effective: "2022-01-01", effectiveNote: "2단계 2022.01 / 3단계 2022.07", category: "대출 규제", scope: "전국", regions: ["전국"], stage: "당시 시행", series: "dsr", previousId: "2021-dsr-plan",
    title: "차주단위 DSR 2·3단계 조기 시행", summary: "총대출 규모에 따른 DSR 적용 확대 시점을 앞당겼습니다.",
    changes: [{ label: "2단계 대상", before: "2022년 7월 확대 계획", after: "2022년 1월, 총대출 2억 초과" }, { label: "3단계 대상", before: "2023년 7월 확대 계획", after: "2022년 7월, 총대출 1억 초과" }],
    audience: "총대출이 기준 금액을 초과하는 차주", caution: "DSR 적용 제외 대출과 총대출액 산정 방식은 별도로 확인해야 합니다. 스트레스 DSR과는 다른 단계 구분입니다.",
    sources: [financial("76740", "가계부채 관리 강화방안 발표")],
  },
  {
    id: "2022-first-home", announced: "2022-07-20", effective: "2022-08-01", effectiveNote: "감독규정 개정 시행", category: "대출 규제", scope: "전국", regions: ["전국"], stage: "당시 시행", series: "ltv", previousId: "2019-high-price",
    title: "생애최초 주택구매자 LTV 상한 80%", summary: "생애최초 구매자에 대해 주택 소재지·가격과 관계없이 LTV 상한을 80%로 완화했습니다.",
    changes: [{ label: "생애최초 LTV", before: "규제지역·가격별 50~70%", after: "지역·주택가격과 무관하게 80%" }, { label: "대출 한도", before: "최대 4억원", after: "최대 6억원" }],
    audience: "생애최초 주택구매자", caution: "2022년 당시 기준입니다. 2025년 수도권·규제지역 생애최초 LTV가 다시 조정됐습니다. DSR 심사도 별개입니다.",
    sources: [financial("78134", "실수요자 내집마련 지원을 위한 가계대출 규제 개선")],
  },
  {
    id: "2023-special-mortgage", announced: "2023-01-11", effective: "2023-01-30", effectiveNote: "1년 한시 운영으로 발표 / 현재 신청 상품 아님", category: "정책대출", scope: "전국", regions: ["전국"], stage: "한시 운영 이력", series: "mortgage",
    title: "특례보금자리론 한시 출시", summary: "일반형 안심전환대출과 적격대출 등을 통합해 고정금리 정책모기지를 한시적으로 확대했습니다.",
    changes: [{ label: "소득 요건", before: "기존 보금자리론 7천만원 이하", after: "특례 상품 소득 제한 없음" }, { label: "상품 범위", before: "기존 보금자리론 등 개별 운영", after: "9억 이하 주택, 최대 5억 대출" }],
    audience: "당시 구입·기존 대출 상환·임차보증금 반환 수요자", caution: "종료된 한시 상품의 출시 당시 기준입니다. 현재 신청 가능 상품으로 안내하지 않습니다. 당시에도 LTV·DTI 및 기타 요건이 있었습니다.",
    sources: [financial("79258", "1.30일부터 특례보금자리론 신청 접수")],
  },
  {
    id: "2023-acquisition-tax", announced: "2023-03-14", effective: "2023-03-14", effectiveNote: "개정 시행 / 소급·추징 요건은 원문 확인", category: "세금", scope: "전국", regions: ["전국"], stage: "개정 이력", series: "tax",
    title: "생애최초 취득세 감면 대상 확대", summary: "생애최초 주택 취득세 감면의 주택가격·소득 요건을 완화했습니다.",
    changes: [{ label: "주택가격", before: "수도권 4억 / 비수도권 3억 이하", after: "12억원 이하" }, { label: "소득·감면", before: "부부합산 7천만원 이하", after: "소득 제한 폐지, 최대 200만원" }],
    audience: "생애최초 유상 주택 취득자", caution: "주택 이력, 실거주·처분 제한 및 감면 추징 사유를 확인해야 합니다. 자동으로 취득세를 차감하지 않습니다.",
    sources: [source("행정안전부", "https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000016&nttId=99272", "생애최초 주택구입 취득세 감면 운영기준 제2023-13호", "공식 게시정보 대조"), source("행정안전부", "https://www.mois.go.kr/frt/bbs/type002/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000205&nttId=99147", "2023년 지방세 이렇게 달라집니다", "공식 검색 색인 대조")],
  },
  {
    id: "2023-newborn-launch", announced: "2023-12-27", effective: "2024-01-29", effectiveNote: "신생아 특례 구입·전세자금 신청 접수", category: "정책대출", scope: "전국", regions: ["전국"], stage: "당시 시행", series: "newborn",
    title: "신생아 특례 구입·전세자금 대출 신설", summary: "출산가구를 위한 주택 구입자금과 전세자금 대출 지원을 발표했습니다.",
    changes: [{ label: "출산가구 지원", before: "기존 기금대출 체계", after: "신생아 특례 대출 신설" }, { label: "구입자금 한도", before: "기존 상품별 한도", after: "출시 당시 최대 5억원" }],
    audience: "출산·입양 등 상품별 요건을 충족하는 가구", caution: "출시 당시 한도입니다. 소득·자산·출생일·주택가격·주택 수 요건과 이후 한도 변경을 기금 상품 안내에서 확인하세요.",
    sources: [housing("95089210", "2024년부터 출산가구 최대 5억원 주택 구입자금 대출지원")],
  },
  {
    id: "2024-stress-1", announced: "2024-02-26", effective: "2024-02-26", effectiveNote: "은행권 주택담보대출부터 도입", category: "대출 규제", scope: "전국", regions: ["전국"], stage: "당시 시행", series: "stress",
    title: "스트레스 DSR 1단계 시행", summary: "대출 기간 중 금리 상승 가능성을 한도 심사에 반영하기 시작했습니다.",
    changes: [{ label: "심사 금리", before: "스트레스 가산 도입 전", after: "기본 스트레스 금리 0.38%p" }, { label: "적용 대상", before: "기존 DSR 심사", after: "은행권 주택담보대출" }],
    audience: "은행권 변동·혼합·주기형 주담대 차주", caution: "스트레스 금리는 실제 약정금리에 붙는 이자가 아닙니다. 상품 유형에 따라 반영 비율이 다릅니다.",
    sources: [financial("81777", "2.26일부터 은행권 주택담보대출 스트레스 DSR 시행")],
  },
  {
    id: "2024-stress-2", announced: "2024-08-21", effective: "2024-09-01", effectiveNote: "2단계 시행 및 수도권 은행 주담대 가산 강화", category: "대출 규제", scope: "전국 / 수도권 차등", regions: ["전국"], stage: "당시 시행", series: "stress", previousId: "2024-stress-1",
    title: "스트레스 DSR 2단계, 수도권 심사 강화", summary: "2단계를 시행하면서 은행권 수도권 주담대의 스트레스 금리를 높였습니다.",
    changes: [{ label: "수도권 은행 주담대", before: "1단계 0.38%p", after: "스트레스 금리 1.2%p" }, { label: "내부관리", before: "DSR 미산출 대출 존재", after: "은행 모든 가계대출 DSR 산출" }],
    audience: "은행권 수도권 주담대 이용자 등", caution: "내부관리용 산출 확대와 실제 차주 규제 적용은 다릅니다. 수도권 은행 주담대 수치를 모든 대출에 적용하지 마세요.",
    sources: [financial("82931", "상환능력 심사 중심의 가계부채 관리기조 확립")],
  },
  {
    id: "2024-newborn-income", announced: "2024-11-28", effective: null, effectiveNote: "발표 자료 수록 / 세부 시행일 원문 재확인 필요", category: "정책대출", scope: "전국", regions: ["전국"], stage: "발표 이력", series: "newborn", previousId: "2023-newborn-launch",
    title: "신생아 특례대출, 맞벌이 소득요건 완화", summary: "맞벌이 부부의 신생아 특례대출 소득 기준을 연 2억원까지 확대하는 지원을 발표했습니다.",
    changes: [{ label: "맞벌이 소득 요건", before: "기존 신생아 특례 소득 기준", after: "맞벌이 부부 연소득 2억원까지" }],
    audience: "신생아 특례대출을 검토하는 맞벌이 가구", caution: "모든 가구에 2억원 기준이 적용된다는 뜻이 아닙니다. 부부 각각의 소득 등 세부 조건과 신청일 기준을 확인해야 합니다.",
    sources: [housing("95090411", "신생아 특례 대출, 연소득 2.0억원 맞벌이 부부까지 지원")],
  },
  {
    id: "2025-stress-3", announced: "2025-05-20", effective: "2025-07-01", effectiveNote: "3단계 시행 / 지방 주담대 별도 적용", category: "대출 규제", scope: "전국 / 지역 차등", regions: ["전국"], stage: "당시 시행", series: "stress", previousId: "2024-stress-2",
    title: "스트레스 DSR 3단계 시행방안 확정", summary: "DSR이 적용되는 전 금융권 가계대출로 스트레스 심사를 확대했습니다.",
    changes: [{ label: "적용 범위", before: "2단계 대상 대출", after: "전 업권 DSR 적용 가계대출" }, { label: "기본 가산", before: "2단계 지역별 차등", after: "1.50%p / 지방 주담대 0.75%p" }],
    audience: "DSR 적용 가계대출 차주", caution: "신용대출은 잔액 1억원 초과 시 적용하는 등 예외가 있습니다. 이 수치는 2025년 7월 기준이며 이후 변경 이력을 확인하세요.",
    sources: [financial("84617", "3단계 스트레스 DSR 시행방안 확정·발표")],
  },
  {
    id: "2025-lending-cap", announced: "2025-06-27", effective: "2025-06-28", effectiveNote: "수도권·규제지역 구입용 주담대 / 경과규정 별도", category: "대출 규제", scope: "수도권·규제지역", regions: ["서울", "경기·인천"], stage: "당시 시행", series: "ltv", previousId: "2022-first-home",
    title: "6.27 대책, 구입용 주담대 6억원 제한", summary: "수도권·규제지역의 주택 구입용 주담대에 총액 한도와 만기 제한을 도입했습니다.",
    changes: [{ label: "총액 한도", before: "별도 총액 한도 없음", after: "최대 6억원" }, { label: "대출 만기", before: "은행별 자율관리", after: "30년 이내" }, { label: "생애최초 LTV", before: "80%", after: "수도권·규제지역 70%" }],
    audience: "수도권·규제지역 주택 구입 차주", caution: "6억원은 보장 한도가 아닙니다. LTV·DSR 등으로 더 낮아질 수 있고 정책대출·중도금대출 및 기존 계약의 예외가 있습니다.",
    sources: [financial("84824", "수도권 중심의 가계부채 관리 강화 방안")],
  },
  {
    id: "2025-supply", announced: "2025-09-07", effective: null, effectiveNote: "2026~2030년 공급 계획 / 개별 사업 일정 별도", category: "공급·청약", scope: "수도권", regions: ["서울", "경기·인천"], stage: "발표·추진", series: "supply",
    title: "9.7 주택공급 확대방안", summary: "2030년까지 수도권 135만호 신규 착공과 공공택지의 LH 직접 시행 확대 계획을 발표했습니다.",
    changes: [{ label: "착공 목표", before: "기존 공급 추진 체계", after: "2030년까지 수도권 135만호" }, { label: "공공택지", before: "기존 사업 시행 방식", after: "LH 직접 시행 확대" }],
    audience: "수도권 분양·공공주택을 기다리는 수요자", caution: "착공 목표는 입주 완료나 지금 신청 가능한 모집공고를 뜻하지 않습니다. 지구별 모집·준공 일정은 따로 확인하세요.",
    sources: [housing("95091185", "새정부 주택공급 확대방안 발표")],
  },
  {
    id: "2025-price-cap", announced: "2025-10-15", effective: "2025-10-16", effectiveNote: "가격별 구입용 주담대 한도 적용 / 구역 지정과 경과규정 별도", reviewedAt: REVIEWED_AT, category: "대출 규제", scope: "수도권·규제지역", regions: ["서울", "경기·인천"], stage: "당시 시행", series: "ltv", previousId: "2025-lending-cap",
    title: "10.15 대책, 주택가격별 대출 한도 차등", summary: "고가주택의 구입용 주담대 한도를 더 낮추고, 서울 전역과 경기 일부 지역의 규제 지정을 발표했습니다.",
    changes: [{ label: "15억 초과~25억 이하", before: "구입용 주담대 최대 6억원", after: "최대 4억원" }, { label: "25억원 초과", before: "구입용 주담대 최대 6억원", after: "최대 2억원" }, { label: "15억원 이하", before: "구입용 주담대 최대 6억원", after: "최대 6억원 유지" }, { label: "지역 지정", before: "종전 규제지역", after: "서울 전역·경기 12개 지역" }],
    audience: "수도권·규제지역 주택 구입 수요자", caution: "한도는 승인 보장이 아닙니다. 중도금·이주비 대출은 이번 가격별 축소 대상에서 제외됐습니다. 계약·계약금·토지거래허가 신청 시점에 따른 예외, 구역 경계와 지정일은 원문을 확인하세요. 세금 개편 검토는 확정 세율이 아닙니다.",
    sources: [financial("85432", "10.15 대출수요 관리 방안: 한도·시행일"), source("금융위원회", "https://www.fsc.go.kr/po020201/85518", "대출수요 관리 방안 FAQ: 경과규정"), financial("85437", "주택시장 안정화 대책: 구역 지정")],
  },
  {
    id: "2025-stress-floor", announced: "2025-10-15", effective: "2025-10-16", effectiveNote: "신규 취급 대출 기준 / 계약일별 경과규정 별도", reviewedAt: REVIEWED_AT, category: "대출 규제", scope: "수도권·규제지역 주담대", regions: ["전국"], stage: "당시 시행", series: "stress", previousId: "2025-stress-3",
    title: "10.15 대책, 주담대 스트레스 금리 하한 상향", summary: "수도권·규제지역 주담대 심사에 쓰는 스트레스 금리 하한을 높였습니다.",
    changes: [{ label: "해당 주담대 하한", before: "1.5%", after: "3.0%" }, { label: "지방 비규제 주담대", before: "2단계 별도 적용", after: "이번 상향 대상에서 제외" }],
    audience: "수도권·규제지역 주담대 차주", caution: "심사 가산금리이며 실제 약정이자가 아닙니다. 금리유형별 적용 비율과 종전 계약의 예외가 있고 기존 대출에 일괄 소급하지 않습니다. 당시 변경 이력으로, 현재 조건은 후속 시행문을 확인하세요.",
    sources: [financial("85432", "10.15 대출수요 관리 방안: 스트레스 금리"), source("금융위원회", "https://www.fsc.go.kr/po020201/85518", "대출수요 관리 방안 FAQ: 스트레스 적용 범위")],
  },
  {
    id: "2025-lease-dsr", announced: "2025-10-15", effective: "2025-10-29", effectiveNote: "1주택자 신규 전세대출 / 종전 임대차계약·증액 없는 연장 예외", reviewedAt: REVIEWED_AT, category: "대출 규제", scope: "수도권·규제지역 임차 주택", regions: ["전국"], stage: "당시 시행", series: "dsr", previousId: "2021-dsr-advance",
    title: "1주택자 전세대출 이자, DSR에 반영", summary: "1주택자가 수도권·규제지역에서 받는 전세대출의 이자 상환분을 DSR 심사에 포함했습니다.",
    changes: [{ label: "전세대출 DSR", before: "적용 제외", after: "해당 1주택자 이자 상환분 반영" }],
    audience: "보유 주택의 소재지와 무관한 1주택자 중 해당 지역 전세대출 차주", caution: "이자는 반영하지만 원금은 제외합니다. 무주택자 전체 대상 조치가 아니며 버팀목·은행과 지자체 협약 전세대출 등 정책 목적 대출은 제외됩니다. 10.28일까지의 임대차계약·계약금 증빙과 증액 없는 연장 등 예외를 확인하세요.",
    sources: [financial("85432", "10.15 대출수요 관리 방안: 전세대출 DSR"), source("금융위원회", "https://www.fsc.go.kr/po020201/85518", "대출수요 관리 방안 FAQ: 전세대출 경과규정")],
  },
  {
    id: "2026-stress-first-half", announced: "2025-12-10", effective: "2026-01-01", effectiveNote: "2026.01.01~06.30 운영방안 / 금리 고시·유형별 비율 별도", reviewedAt: REVIEWED_AT, category: "대출 규제", scope: "지방 비규제지역 주담대", regions: ["비수도권"], stage: "당시 운영방안", series: "stress", previousId: "2025-stress-floor",
    title: "지방 주담대, 2단계 스트레스 DSR 유예 연장", summary: "지방 비규제 주담대의 2단계 적용을 2026년 상반기까지 유지하는 운영방안을 발표했습니다.",
    changes: [{ label: "지방 3단계 유예", before: "2025.12.31까지", after: "2026.06.30까지 유지" }, { label: "기본 적용비율", before: "2단계 50%", after: "2단계 50% 유지" }],
    audience: "지방 비규제지역 주택을 담보로 대출하는 차주", caution: "2026년 상반기 운영방안입니다. 규제지역은 지방에 있어도 별도 기준입니다. 최종 심사 가산은 고시 금리·기본 비율·금리유형별 비율을 함께 적용하며 하반기 연장은 별도 기록을 확인하세요.",
    sources: [financial("85824", "2026년 상반기 스트레스 DSR 운영방안")],
  },
  {
    id: "2026-debt", announced: "2026-04-01", effective: null, effectiveNote: "2026년 관리방안 / 세부 조치 일정 별도", category: "대출 규제", scope: "전국", regions: ["전국"], stage: "발표 이력", series: "debt-target",
    title: "2026년 가계부채 관리방안", summary: "금융권 총량관리와 다주택자·임대사업자의 수도권·규제지역 아파트 담보대출 만기연장 제한 방안을 발표했습니다.",
    changes: [{ label: "증가율 관리", before: "2025년 증가율 실적 1.7%", after: "2026년 관리목표 1.5%" }, { label: "일부 만기연장", before: "기존 대출 관리", after: "제한 강화 / 불가피한 사유 예외" }],
    audience: "금융회사 및 해당 담보대출 이용자", caution: "1.5%는 개인 대출금리가 아닌 금융권 총량 목표입니다. 8월 발표에서 목표가 조정됐습니다.",
    sources: [financial("86606", "2026년도 가계부채 관리방안 발표")],
  },
  {
    id: "2026-non-apartment", announced: "2026-05-26", effective: null, effectiveNote: "공급 지원 계획 / 과제별 일정 확인", category: "공급·청약", scope: "수도권 중심", regions: ["서울", "경기·인천"], stage: "발표·추진", series: "supply", previousId: "2025-supply",
    title: "비아파트 공급 확대·아파트 조기 착공 지원", summary: "도시형생활주택 등 비아파트 공급과 수도권 아파트 조기 착공을 지원하는 방안을 발표했습니다.",
    changes: [{ label: "비아파트 공급", before: "기존 공급 지원", after: "수도권 2026~2027년 4.1만호 계획" }, { label: "아파트 착공", before: "기존 사업 일정", after: "수도권 10만호 조기 착공 지원" }],
    audience: "수도권 주택 공급·분양을 확인하는 수요자", caution: "지원 계획의 물량입니다. 확정 분양 물량이나 입주 완료 물량으로 해석하지 마세요.",
    sources: [housing("95092046", "도시형생활주택 등 비아파트 공급 확대 및 수도권 아파트 10만호 조기 착공 지원")],
  },
  {
    id: "2026-stress-extension", announced: "2026-07-01", effective: "2026-07-01", effectiveNote: "공식 시행 페이지의 최종연장일 기준 / 2026.12.31까지", category: "대출 규제", scope: "전국 / 지역·금리유형 차등", regions: ["전국"], stage: "행정지도 시행", series: "stress", previousId: "2026-stress-first-half",
    title: "스트레스 DSR 행정지도, 하반기 연장", summary: "금융행정지도 제2024-002호의 존속기간이 2026년 하반기로 연장됐습니다.",
    changes: [{ label: "존속기간", before: "종전 행정지도 기간", after: "2026.07.01 ~ 2026.12.31" }, { label: "적용 확인", before: "과거 단계별 발표 자료", after: "연장 시행문·첨부 기준 확인" }],
    audience: "DSR 적용 대출을 검토하는 차주", caution: "시행 페이지에서 연장 상태를 확인했습니다. 금리유형별 수치는 첨부문 대조가 필요해 이 항목에서 자동 계산에 반영하지 않습니다. 같은 주제의 기록이 모두 법적으로 앞선 기록을 대체하는 것은 아닙니다.",
    sources: [source("금융위원회", "https://better.fsc.go.kr/fsc_new/status/adminMap/OpertnDetail.do?muNo=145&postNo=4215&stNo=11", "스트레스 DSR 제도 금융행정지도 변경 시행", "시행 페이지 확인 / 첨부 수치 미반영")],
  },
  {
    id: "2026-fast-supply", announced: "2026-08-13", effective: null, effectiveNote: "공급 계획 발표 / 법령·사업별 후속 일정 상이", category: "공급·청약", scope: "수도권 중심", regions: ["서울", "경기·인천"], stage: "발표·추진", series: "supply", previousId: "2025-supply",
    title: "8.13 주택 신속공급 방안", summary: "수도권 23만호 이상 추가 공급을 추진하고 공공택지의 착공 기간을 단축하는 계획입니다.",
    changes: [{ label: "공급 계획", before: "2026~2030년 135만호 착공 목표", after: "수도권 23만호+α 추가 공급 추진" }, { label: "공공택지 착공모델", before: "택지 발표 후 68개월", after: "최단기 모델 37개월 목표" }],
    audience: "수도권 청년·신혼부부 및 실수요자", caution: "공급 목표이지 당장 청약 가능한 주택 수가 아닙니다. 입지·가격·자격은 개별 모집공고를 확인하세요.",
    sources: [financial("87517", "수도권 추가 공급 및 청년 등 실수요자 금융지원 강화")],
  },
  {
    id: "2026-finance-support", announced: "2026-08-13", effective: null, effectiveNote: "금융 종합대책 발표 / 상품별 시행 공고 별도", category: "정책대출", scope: "전국", regions: ["전국"], stage: "발표·추진", series: "debt-target", previousId: "2026-debt",
    title: "실수요자 금융지원과 총량 관리목표 조정", summary: "주택공급 촉진과 청년 주거지원을 위해 금융지원 및 총량관리 방향을 조정했습니다.",
    changes: [{ label: "가계부채 증가율 목표", before: "당초 1.5%", after: "3% 수준으로 관리" }, { label: "청년 주거지원", before: "기존 금융지원 체계", after: "주거지원 3종 세트 출시 계획" }],
    audience: "청년·실수요자 및 금융회사", caution: "3%는 개인 대출금리나 DSR 비율이 아닙니다. 출시 계획만으로 신청 가능하다고 판단하지 마세요.",
    sources: [financial("87517", "수도권 추가 공급 및 청년 등 실수요자 금융지원 강화")],
  },
  {
    id: "2026-tax-proposal", announced: "2026-08-26", effective: null, effectiveNote: "입법예고 후 국회 제출 예정 / 시행 확정 아님", category: "세금", scope: "전국", regions: ["전국"], stage: "개편안·미확정", series: "tax", previousId: "2023-acquisition-tax",
    title: "지방세제 개편안, 생애최초 감면 확대 추진", summary: "청년의 취득세 감면 한도와 생애최초 감면 대상을 넓히는 법률 개정안을 발표했습니다.",
    changes: [{ label: "40세 미만 감면 한도", before: "200만원", after: "300만원으로 확대 제안" }, { label: "생애최초 대상", before: "주택", after: "주거용 오피스텔 포함 제안" }],
    audience: "생애최초 구입을 계획하는 청년·무주택자", caution: "개편안입니다. 국회 의결·공포·시행 여부를 확인하기 전에는 확대 감면을 받을 수 있다고 가정하면 안 됩니다.",
    sources: [source("행정안전부", "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=129005", "2026년 지방세제 개편안 발표")],
  },
].map((policy) => ({ ...policy, reviewedAt: policy.reviewedAt || INITIAL_REVIEWED_AT }));

export const COLLECTION = {
  title: "2017–2026 주요 주거정책 이력",
  included: "전국 주요 대출 규제, 정책대출, 공급계획, 취득세, 임대차 제도 중 출처를 확보한 기록",
  missing: "모든 법령 개정·지자체 조례·모집공고를 망라하지 않습니다. 과거 대책 일부, 금융 감독규정의 후속 개정과 최신 상품별 요건은 추가 검증이 필요합니다. 지역별 지원·공고 안내는 지역 정보에서 별도로 확인할 수 있습니다.",
  method: "정책 사건 단위로 수록합니다. 같은 발표의 공급·금융 조치는 별도 항목일 수 있습니다. 기록 수는 국내 전체 정책 수가 아닙니다.",
};
