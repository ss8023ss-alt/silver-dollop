/* ══════════════════════════════════════════
   과거 성과 데이터 (C003 중복 제거, 70건)
══════════════════════════════════════════ */
const PAST = [
  {id:'C001',title:'퇴근 후 5분 루틴으로 인생 바뀜',type:'숏폼',topic:'생산성',channel:'유튜브',ctr:5.8,eng:9.2,reach:42000,len:18,emoji:true,hour:20},
  {id:'C002',title:'주니어 마케터가 3개월 만에 한 일',type:'숏폼',topic:'커리어',channel:'유튜브',ctr:5.2,eng:8.7,reach:38500,len:19,emoji:true,hour:20},
  {id:'C003',title:'이 앱 하나로 일정 관리 끝',type:'숏폼',topic:'생산성',channel:'인스타그램',ctr:4.9,eng:8.1,reach:31200,len:15,emoji:true,hour:20},
  {id:'C004',title:'2026 마케팅 트렌드 30초 요약',type:'숏폼',topic:'트렌드',channel:'유튜브',ctr:5.5,eng:9.0,reach:45100,len:19,emoji:true,hour:18},
  {id:'C005',title:'합격자가 말하는 포트폴리오 비밀',type:'숏폼',topic:'커리어',channel:'인스타그램',ctr:4.7,eng:7.8,reach:28900,len:17,emoji:true,hour:20},
  {id:'C006',title:'하루 1시간 아낀 자동화 꿀팁',type:'숏폼',topic:'생산성',channel:'유튜브',ctr:5.1,eng:8.4,reach:36700,len:16,emoji:true,hour:18},
  {id:'C007',title:'AI 툴 3개로 업무 반토막',type:'숏폼',topic:'트렌드',channel:'인스타그램',ctr:4.6,eng:7.5,reach:27500,len:15,emoji:true,hour:20},
  {id:'C008',title:'이직 6개월 차 솔직 후기',type:'숏폼',topic:'후기',channel:'유튜브',ctr:4.3,eng:8.9,reach:24300,len:14,emoji:true,hour:20},
  {id:'C009',title:'노션으로 만드는 업무 대시보드',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:4.5,eng:7.2,reach:26800,len:16,emoji:true,hour:20},
  {id:'C010',title:'비전공자 개발자 취업 로드맵',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:4.2,eng:6.9,reach:25100,len:15,emoji:true,hour:18},
  {id:'C011',title:'요즘 뜨는 생성형 AI 5가지',type:'카드뉴스',topic:'트렌드',channel:'인스타그램',ctr:4.4,eng:7.0,reach:27200,len:16,emoji:true,hour:20},
  {id:'C012',title:'갓생 사는 사람들의 아침 루틴',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:4.0,eng:6.5,reach:23400,len:16,emoji:true,hour:18},
  {id:'C013',title:'면접 질문 TOP10 답변 정리',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:3.9,eng:6.2,reach:22100,len:17,emoji:true,hour:20},
  {id:'C014',title:'수강생 100명 만족도 후기 모음',type:'카드뉴스',topic:'후기',channel:'인스타그램',ctr:3.7,eng:7.4,reach:20800,len:18,emoji:true,hour:18},
  {id:'C015',title:'링크드인 프로필 최적화 체크리스트',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:3.8,eng:6.0,reach:21500,len:18,emoji:true,hour:20},
  {id:'C016',title:'2026 상반기 콘텐츠 트렌드 정리',type:'카드뉴스',topic:'트렌드',channel:'인스타그램',ctr:4.1,eng:6.7,reach:24900,len:19,emoji:true,hour:18},
  {id:'C017',title:'엑셀 단축키 모음 (저장용)',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:2.9,eng:4.8,reach:15600,len:15,emoji:false,hour:12},
  {id:'C018',title:'신입 연봉 협상 5단계',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:3.1,eng:5.0,reach:16800,len:12,emoji:false,hour:12},
  {id:'C019',title:'점심시간 10분 트렌드 브리핑',type:'숏폼',topic:'트렌드',channel:'유튜브',ctr:3.4,eng:5.6,reach:18200,len:16,emoji:false,hour:12},
  {id:'C020',title:'업무 효율 높이는 메일 작성법',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:2.7,eng:4.5,reach:14300,len:16,emoji:false,hour:8},
  {id:'C021',title:'커리어 전환 고민 상담 후기',type:'숏폼',topic:'후기',channel:'인스타그램',ctr:3.2,eng:6.1,reach:17100,len:15,emoji:true,hour:12},
  {id:'C022',title:'아침형 인간 되는 법 30초',type:'숏폼',topic:'생산성',channel:'유튜브',ctr:3.0,eng:4.9,reach:16400,len:15,emoji:false,hour:8},
  {id:'C023',title:'요즘 채용 시장 분위기 정리',type:'카드뉴스',topic:'트렌드',channel:'인스타그램',ctr:3.3,eng:5.2,reach:17900,len:15,emoji:false,hour:12},
  {id:'C024',title:'비전공자를 위한 데이터 분석 입문 완벽 가이드',type:'블로그',topic:'커리어',channel:'블로그',ctr:3.6,eng:4.2,reach:12400,len:25,emoji:false,hour:8},
  {id:'C025',title:'노션 데이터베이스 200% 활용하는 방법 총정리',type:'블로그',topic:'생산성',channel:'블로그',ctr:3.8,eng:4.5,reach:13900,len:26,emoji:false,hour:12},
  {id:'C026',title:'2026년 디지털 마케팅 트렌드 심층 분석 리포트',type:'블로그',topic:'트렌드',channel:'블로그',ctr:4.0,eng:4.8,reach:15200,len:27,emoji:false,hour:8},
  {id:'C027',title:'주니어에서 시니어로 가는 커리어 성장 전략 7가지',type:'블로그',topic:'커리어',channel:'블로그',ctr:3.5,eng:4.0,reach:11800,len:27,emoji:false,hour:12},
  {id:'C028',title:'수강 후기: 3개월간의 부트캠프 완주 솔직 기록',type:'블로그',topic:'후기',channel:'블로그',ctr:3.3,eng:5.5,reach:10900,len:26,emoji:false,hour:8},
  {id:'C029',title:'생산성을 두 배로 높이는 시간 관리 프레임워크',type:'블로그',topic:'생산성',channel:'블로그',ctr:3.7,eng:4.3,reach:13100,len:25,emoji:false,hour:12},
  {id:'C030',title:'개발자 이력서 작성법 현직자가 알려주는 핵심',type:'블로그',topic:'커리어',channel:'블로그',ctr:3.9,eng:4.6,reach:14500,len:24,emoji:false,hour:8},
  {id:'C031',title:'생성형 AI가 바꾸는 콘텐츠 마케팅의 미래',type:'블로그',topic:'트렌드',channel:'블로그',ctr:3.4,eng:3.9,reach:11200,len:23,emoji:false,hour:12},
  {id:'C032',title:'처음 시작하는 사람도 쉽게 따라하는 SQL 기초 문법 정리부터 실전 쿼리까지',type:'블로그',topic:'커리어',channel:'블로그',ctr:1.4,eng:2.1,reach:6200,len:42,emoji:false,hour:8},
  {id:'C033',title:'바쁜 직장인을 위한 효율적인 업무 자동화 도구 완전 정복 가이드 모음집',type:'블로그',topic:'생산성',channel:'블로그',ctr:1.6,eng:2.3,reach:6800,len:39,emoji:false,hour:8},
  {id:'C034',title:'2026 마케팅 채용 시장 전망과 준비해야 할 핵심 역량 총정리 분석',type:'블로그',topic:'트렌드',channel:'블로그',ctr:1.8,eng:2.5,reach:7400,len:38,emoji:false,hour:12},
  {id:'C035',title:'후기 모음 - 다양한 수강생들의 진솔한 학습 경험과 변화 이야기 기록',type:'블로그',topic:'후기',channel:'블로그',ctr:1.5,eng:3.2,reach:5900,len:38,emoji:false,hour:8},
  {id:'C036',title:'한눈에 보는 2026 콘텐츠 마케팅 지표',type:'인포그래픽',topic:'트렌드',channel:'인스타그램',ctr:3.5,eng:5.4,reach:19200,len:22,emoji:true,hour:18},
  {id:'C037',title:'연봉 인상률 데이터로 보는 직무별 비교',type:'인포그래픽',topic:'커리어',channel:'인스타그램',ctr:3.2,eng:5.0,reach:17600,len:21,emoji:true,hour:18},
  {id:'C038',title:'생산성 앱 사용률 통계 인포그래픽',type:'인포그래픽',topic:'생산성',channel:'블로그',ctr:2.6,eng:3.5,reach:9800,len:18,emoji:false,hour:12},
  {id:'C039',title:'채용 트렌드 한 장 요약',type:'인포그래픽',topic:'트렌드',channel:'유튜브',ctr:2.4,eng:3.8,reach:12700,len:13,emoji:false,hour:12},
  {id:'C040',title:'수강생 취업률 성과 인포그래픽',type:'인포그래픽',topic:'후기',channel:'인스타그램',ctr:3.3,eng:5.6,reach:18100,len:16,emoji:true,hour:18},
  {id:'C041',title:'직무별 필수 스킬셋 비교표',type:'인포그래픽',topic:'커리어',channel:'인스타그램',ctr:3.0,eng:4.7,reach:16300,len:14,emoji:true,hour:12},
  {id:'C042',title:'주간 콘텐츠 성과 리포트 샘플',type:'인포그래픽',topic:'생산성',channel:'블로그',ctr:2.5,eng:3.4,reach:9100,len:16,emoji:false,hour:8},
  {id:'C043',title:'월요일 동기부여 한 마디',type:'숏폼',topic:'생산성',channel:'인스타그램',ctr:3.6,eng:6.3,reach:19800,len:13,emoji:true,hour:8},
  {id:'C044',title:'현직 PM이 추천하는 협업 툴',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:3.4,eng:5.5,reach:18400,len:16,emoji:true,hour:18},
  {id:'C045',title:'비전공 취업 성공 사례 3가지',type:'숏폼',topic:'후기',channel:'유튜브',ctr:4.0,eng:7.6,reach:23200,len:16,emoji:true,hour:20},
  {id:'C046',title:'트렌드 따라잡기: 숏폼 마케팅 전략',type:'블로그',topic:'트렌드',channel:'블로그',ctr:2.9,eng:3.6,reach:9600,len:19,emoji:false,hour:12},
  {id:'C047',title:'퇴사 전에 꼭 준비할 것들',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:3.5,eng:5.8,reach:19100,len:14,emoji:true,hour:18},
  {id:'C048',title:'집중력 높이는 작업 환경 세팅',type:'숏폼',topic:'생산성',channel:'유튜브',ctr:4.1,eng:7.0,reach:22600,len:16,emoji:true,hour:18},
  {id:'C049',title:'마케터 포트폴리오 이렇게 만들었어요',type:'카드뉴스',topic:'후기',channel:'인스타그램',ctr:3.6,eng:6.4,reach:19700,len:19,emoji:true,hour:20},
  {id:'C050',title:'AI 시대 살아남는 직무 역량',type:'카드뉴스',topic:'트렌드',channel:'인스타그램',ctr:3.8,eng:6.1,reach:21300,len:16,emoji:true,hour:18},
  {id:'C051',title:'아침 루틴 30일 챌린지 후기',type:'숏폼',topic:'후기',channel:'인스타그램',ctr:3.7,eng:7.1,reach:20400,len:16,emoji:true,hour:20},
  {id:'C052',title:'데이터로 보는 콘텐츠 발행 시간',type:'인포그래픽',topic:'트렌드',channel:'인스타그램',ctr:3.1,eng:4.9,reach:16100,len:17,emoji:true,hour:12},
  {id:'C053',title:'신입 마케터 첫 3개월 가이드',type:'블로그',topic:'커리어',channel:'블로그',ctr:3.5,eng:4.1,reach:12200,len:16,emoji:false,hour:8},
  {id:'C054',title:'업무 자동화 입문 노션 템플릿',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:3.9,eng:6.2,reach:22000,len:16,emoji:true,hour:18},
  {id:'C055',title:'요즘 핫한 마케팅 채널 분석',type:'블로그',topic:'트렌드',channel:'블로그',ctr:3.2,eng:3.8,reach:10700,len:15,emoji:false,hour:12},
  {id:'C056',title:'면접 합격 후기 솔직 공유',type:'숏폼',topic:'후기',channel:'유튜브',ctr:4.2,eng:8.0,reach:24800,len:14,emoji:true,hour:20},
  {id:'C057',title:'생산성 덕후의 책상 공개',type:'숏폼',topic:'생산성',channel:'인스타그램',ctr:3.8,eng:6.6,reach:20900,len:13,emoji:true,hour:20},
  {id:'C058',title:'커리어 점프업 한 사람들의 공통점',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:4.0,eng:6.3,reach:23100,len:18,emoji:true,hour:18},
  {id:'C059',title:'2026 채용 키워드 5가지',type:'카드뉴스',topic:'트렌드',channel:'인스타그램',ctr:3.7,eng:5.9,reach:20100,len:15,emoji:true,hour:18},
  {id:'C060',title:'느린 학습자를 위한 공부법',type:'블로그',topic:'생산성',channel:'블로그',ctr:3.0,eng:3.7,reach:10200,len:14,emoji:false,hour:12},
  {id:'C061',title:'숏폼으로 브랜딩하는 법',type:'숏폼',topic:'트렌드',channel:'유튜브',ctr:4.4,eng:7.9,reach:26200,len:12,emoji:true,hour:20},
  {id:'C062',title:'합격 자소서 첨삭 전후 비교',type:'카드뉴스',topic:'커리어',channel:'인스타그램',ctr:3.6,eng:5.7,reach:19500,len:15,emoji:true,hour:12},
  {id:'C063',title:'주말에 몰아서 보는 트렌드 모음',type:'블로그',topic:'트렌드',channel:'블로그',ctr:2.8,eng:3.5,reach:9400,len:17,emoji:false,hour:8},
  {id:'C064',title:'집에서도 일 잘하는 사람의 습관',type:'숏폼',topic:'생산성',channel:'인스타그램',ctr:3.9,eng:6.8,reach:21700,len:17,emoji:true,hour:18},
  {id:'C065',title:'수료생 인터뷰: 6개월의 변화',type:'인포그래픽',topic:'후기',channel:'인스타그램',ctr:3.4,eng:5.8,reach:18600,len:16,emoji:true,hour:18},
  {id:'C066',title:'마케팅 직무 연봉 현실 공개',type:'숏폼',topic:'커리어',channel:'유튜브',ctr:4.5,eng:8.2,reach:27800,len:15,emoji:true,hour:20},
  {id:'C067',title:'올해 꼭 써봐야 할 AI 도구',type:'카드뉴스',topic:'트렌드',channel:'인스타그램',ctr:4.2,eng:6.9,reach:24500,len:16,emoji:true,hour:20},
  {id:'C069',title:'점심에 보는 커리어 짧은 영상',type:'숏폼',topic:'커리어',channel:'유튜브',ctr:3.5,eng:null,reach:18900,len:16,emoji:true,hour:12},
  {id:'C070',title:'인스타 카드뉴스 잘 만드는 법',type:'카드뉴스',topic:'생산성',channel:'인스타그램',ctr:3.8,eng:6.1,reach:null,len:16,emoji:true,hour:18}
];

/* ══════════════════════════════════════════
   TF-IDF (char_wb, n-gram 1~3) + 코사인 유사도
══════════════════════════════════════════ */
function hourLabel(h) {
  const m = {8:'오전8시',12:'정오12시',18:'저녁6시',20:'저녁8시'};
  return m[h] || `${h}시`;
}

function makeText(r) {
  const e = (r.emoji === true) ? '이모지있음' : '이모지없음';
  const t = r.type || '', tp = r.topic || '';
  return `${r.title} ${t} ${t} ${tp} ${tp} ${r.channel} ${hourLabel(r.hour)} ${e}`;
}

function charWbNgrams(text, minN, maxN) {
  const ng = [];
  const words = text.split(/\s+/).filter(w => w.length > 0);
  for (const w of words) {
    const p = ' ' + w + ' ';
    for (let n = minN; n <= maxN; n++) {
      for (let i = 0; i <= p.length - n; i++) ng.push(p.slice(i, i + n));
    }
  }
  return ng;
}

function buildVectors(corpus) {
  const N = corpus.length;
  const termCounts = corpus.map(doc => {
    const ngs = charWbNgrams(doc, 1, 3);
    const c = {};
    for (const g of ngs) c[g] = (c[g] || 0) + 1;
    return { c, total: ngs.length };
  });
  const df = {};
  for (const { c } of termCounts)
    for (const t of Object.keys(c)) df[t] = (df[t] || 0) + 1;
  const idf = {};
  for (const [t, d] of Object.entries(df))
    idf[t] = Math.log((1 + N) / (1 + d)) + 1;
  return termCounts.map(({ c, total }) => {
    const v = {}; let norm = 0;
    for (const [t, cnt] of Object.entries(c)) {
      v[t] = (cnt / total) * (idf[t] || 0);
      norm += v[t] * v[t];
    }
    norm = Math.sqrt(norm);
    if (norm > 0) for (const t of Object.keys(v)) v[t] /= norm;
    return v;
  });
}

function dot(v1, v2) {
  let d = 0;
  const [sm, lg] = Object.keys(v1).length < Object.keys(v2).length ? [v1,v2] : [v2,v1];
  for (const [t, val] of Object.entries(sm)) if (lg[t]) d += val * lg[t];
  return d;
}

function avg(arr) {
  const v = arr.filter(x => x != null && !isNaN(x));
  return v.length ? v.reduce((a,b) => a+b, 0) / v.length : 0;
}

/* ══════════════════════════════════════════
   개선 제안 생성
══════════════════════════════════════════ */
function suggestions(nr, top3) {
  const s = {};
  const past = PAST.filter(r => r.ctr != null);

  // 1. 제목
  const len = nr.title.length;
  const shortCtrs = past.filter(r => r.title.length <= 20).map(r => r.ctr);
  const longCtrs  = past.filter(r => r.title.length >  20).map(r => r.ctr);
  const aS = avg(shortCtrs), aL = avg(longCtrs);
  if (len > 20) {
    s['제목'] = `현재 ${len}자입니다. 20자 이하 콘텐츠 평균 CTR ${aS.toFixed(1)}% vs 20자 초과 ${aL.toFixed(1)}%. 핵심 키워드만 남겨 20자 이내로 압축하고, 숫자("3가지", "30초")나 질문형으로 클릭 유인을 강화하세요.`;
  } else {
    s['제목'] = `현재 ${len}자로 적정 범위입니다. 숫자형("5가지", "7단계")이나 질문형 표현을 추가하면 클릭률을 더 높일 수 있습니다. TOP3 제목 패턴을 참고하세요.`;
  }

  // 2. 포맷
  const sameTopic = past.filter(r => r.topic === nr.topic);
  const typeMap = {};
  for (const r of sameTopic) { if (!typeMap[r.type]) typeMap[r.type]=[]; typeMap[r.type].push(r.ctr); }
  const typeRanked = Object.entries(typeMap).map(([t,c]) => ({t, a:avg(c)})).sort((a,b) => b.a-a.a);
  const myTypeAvg = (typeRanked.find(x=>x.t===nr.type)||{a:0}).a;
  if (typeRanked.length > 1 && typeRanked[0].t !== nr.type) {
    s['포맷'] = `"${nr.topic}" 주제에서 ${typeRanked[0].t} 평균 CTR ${typeRanked[0].a.toFixed(1)}% > ${nr.type} ${myTypeAvg.toFixed(1)}%. ${typeRanked[0].t} 포맷 전환을 검토하거나, 현 포맷 유지 시 제목·이모지로 차이를 만회하세요.`;
  } else {
    s['포맷'] = `현재 포맷(${nr.type})이 "${nr.topic}" 주제에서 가장 높은 평균 CTR을 기록 중입니다(${myTypeAvg.toFixed(1)}%). 포맷 유지를 권장합니다.`;
  }

  // 3. 채널
  const chMap = {};
  for (const r of sameTopic) { if (!chMap[r.channel]) chMap[r.channel]=[]; chMap[r.channel].push(r.ctr); }
  const chRanked = Object.entries(chMap).map(([c,v]) => ({c, a:avg(v)})).sort((a,b) => b.a-a.a);
  const myChAvg = (chRanked.find(x=>x.c===nr.channel)||{a:0}).a;
  if (chRanked.length > 1 && chRanked[0].c !== nr.channel) {
    s['채널'] = `"${nr.topic}" 주제에서 ${chRanked[0].c} 평균 CTR ${chRanked[0].a.toFixed(1)}% > ${nr.channel} ${myChAvg.toFixed(1)}%. 크로스 채널 테스트를 고려하세요.`;
  } else {
    s['채널'] = `현재 채널(${nr.channel})이 "${nr.topic}" 주제에서 상위 성과 채널입니다(평균 ${myChAvg.toFixed(1)}%). 채널 유지를 권장합니다.`;
  }

  // 4. 시간대
  const sameTypeTopicPast = past.filter(r => r.type===nr.type && r.topic===nr.topic);
  const hrMap = {};
  for (const r of sameTypeTopicPast) { if (!hrMap[r.hour]) hrMap[r.hour]=[]; hrMap[r.hour].push(r.ctr); }
  const hrRanked = Object.entries(hrMap).map(([h,v]) => ({h:+h, a:avg(v)})).sort((a,b) => b.a-a.a);
  if (hrRanked.length > 1 && hrRanked[0].h !== nr.hour) {
    const myHrAvg = (hrRanked.find(x=>x.h===nr.hour)||{a:0}).a;
    s['시간대'] = `${nr.type}×${nr.topic} 조합 최적 발행 시간은 ${hourLabel(hrRanked[0].h)}(평균 ${hrRanked[0].a.toFixed(1)}%). 현재 ${hourLabel(nr.hour)}(${myHrAvg.toFixed(1)}%)보다 높습니다. 발행 시간 변경을 검토하세요.`;
  } else if (hrRanked.length > 0) {
    s['시간대'] = `현재 발행 시간(${hourLabel(nr.hour)})이 ${nr.type}×${nr.topic} 조합 최적 시간대입니다(평균 ${hrRanked[0].a.toFixed(1)}%).`;
  } else {
    s['시간대'] = `동일 유형·주제 조합 데이터가 적습니다. 유사 콘텐츠 TOP3의 발행 시간대(${top3.map(r=>hourLabel(r.hour)).join(', ')})를 참고하세요.`;
  }

  // 5. 이모지/CTA
  const sameFC = past.filter(r => r.type===nr.type && r.channel===nr.channel);
  const eY = avg(sameFC.filter(r=>r.emoji===true).map(r=>r.ctr));
  const eN = avg(sameFC.filter(r=>r.emoji!==true).map(r=>r.ctr));
  if (nr.emoji && eY >= eN) {
    s['이모지/CTA'] = `${nr.type}×${nr.channel}에서 이모지 포함 평균 CTR ${eY.toFixed(1)}% vs 미포함 ${eN.toFixed(1)}%. 이모지 유지가 유리합니다. 본문 CTA("저장해두세요 🔖", "공유하기")도 함께 강화하세요.`;
  } else if (!nr.emoji && eY > eN) {
    s['이모지/CTA'] = `${nr.type}×${nr.channel}에서 이모지 포함 시 CTR ${eY.toFixed(1)}% > 미포함 ${eN.toFixed(1)}%. 핵심 이모지 1~2개 추가를 검토하세요.`;
  } else {
    s['이모지/CTA'] = `이모지 여부가 ${nr.type}×${nr.channel} 조합에서 CTR 차이를 크게 만들지 않습니다. CTA 문구("지금 확인", "저장해두세요") 명확화에 집중하세요.`;
  }

  return s;
}

/* ══════════════════════════════════════════
   예측 실행
══════════════════════════════════════════ */
function runPredict() {
  const title   = document.getElementById('f-title').value.trim();
  const type    = document.getElementById('f-type').value;
  const topic   = document.getElementById('f-topic').value;
  const channel = document.getElementById('f-channel').value;
  const hour    = parseInt(document.getElementById('f-hour').value);
  const emoji   = document.getElementById('f-emoji').checked;

  if (!title)   return alert('제목을 입력해 주세요.');
  if (!type)    return alert('콘텐츠 유형을 선택해 주세요.');
  if (!topic)   return alert('주제 카테고리를 선택해 주세요.');
  if (!channel) return alert('발행 채널을 선택해 주세요.');
  if (!hour)    return alert('발행 시간을 선택해 주세요.');

  const nr = { title, type, topic, channel, hour, emoji };

  const allTexts  = PAST.map(makeText);
  const newText   = makeText(nr);
  const corpus    = [...allTexts, newText];
  const vectors   = buildVectors(corpus);
  const newVec    = vectors[vectors.length - 1];
  const pastVecs  = vectors.slice(0, PAST.length);

  const sims = PAST.map((r, i) => ({ r, sim: dot(newVec, pastVecs[i]) }));
  sims.sort((a, b) => b.sim - a.sim);
  const top3 = sims.slice(0, 3);

  const top3ctrs = top3.map(x => x.r.ctr).filter(c => c != null);
  const ctrMin = Math.min(...top3ctrs);
  const ctrMax = Math.max(...top3ctrs);
  const ctrAvg = avg(top3ctrs);

  let grade, gradeClass;
  if (ctrAvg >= 4.5) { grade = '고성과 가능'; gradeClass = 'grade-good'; }
  else if (ctrAvg >= 3.0) { grade = '보통'; gradeClass = 'grade-warn'; }
  else { grade = '개선 필요'; gradeClass = 'grade-bad'; }

  const sugs = suggestions(nr, top3.map(x=>x.r));

  renderResults({ nr, top3, ctrMin, ctrMax, ctrAvg, grade, gradeClass, sugs });
}

/* ══════════════════════════════════════════
   결과 렌더링
══════════════════════════════════════════ */
function ctrClass(v) {
  if (v >= 4.5) return 'ctr-high';
  if (v >= 3.0) return 'ctr-mid';
  return 'ctr-low';
}

function renderResults({ nr, top3, ctrMin, ctrMax, ctrAvg, grade, gradeClass, sugs }) {
  document.getElementById('empty-state').style.display = 'none';
  const el = document.getElementById('results');
  el.style.display = 'flex';

  el.innerHTML = `
    <!-- CTR 요약 -->
    <div class="ctr-card">
      <div class="ctr-top">
        <div>
          <div class="ctr-label">예상 CTR 범위</div>
          <div class="ctr-range">${ctrMin.toFixed(1)}% ~ ${ctrMax.toFixed(1)}%</div>
          <div class="ctr-avg">기대 평균 ${ctrAvg.toFixed(2)}% · 유사 콘텐츠 TOP3 기반</div>
        </div>
        <span class="grade-pill ${gradeClass}">${grade}</span>
      </div>
      <div class="content-meta">
        <span class="meta-item"><strong>${nr.type}</strong></span>
        <span class="meta-item">·</span>
        <span class="meta-item"><strong>${nr.topic}</strong></span>
        <span class="meta-item">·</span>
        <span class="meta-item"><strong>${nr.channel}</strong></span>
        <span class="meta-item">·</span>
        <span class="meta-item">${hourLabel(nr.hour)}</span>
        <span class="meta-item">·</span>
        <span class="meta-item">${nr.emoji ? '이모지 포함' : '이모지 없음'}</span>
        <span class="meta-item">·</span>
        <span class="meta-item">제목 ${nr.title.length}자</span>
      </div>
    </div>

    <!-- TOP3 유사 콘텐츠 -->
    <div class="r-card">
      <div class="r-card-hd">유사 콘텐츠 TOP3</div>
      <div class="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>제목</th>
              <th>유형</th>
              <th>채널</th>
              <th>CTR</th>
              <th>인게이지먼트</th>
              <th>유사도</th>
            </tr>
          </thead>
          <tbody>
            ${top3.map((x, i) => `
            <tr>
              <td><span class="rank rank-${i+1}">${i+1}</span><span class="td-title" title="${x.r.title}">${x.r.title}</span></td>
              <td>${x.r.type}</td>
              <td>${x.r.channel}</td>
              <td class="${ctrClass(x.r.ctr)}">${x.r.ctr != null ? x.r.ctr.toFixed(1)+'%' : '–'}</td>
              <td>${x.r.eng != null ? x.r.eng.toFixed(1)+'%' : '–'}</td>
              <td>
                <div class="sim-bar-wrap">
                  <div class="sim-bar" style="width:${Math.round(x.sim*100)}px; max-width:80px;"></div>
                  <span class="sim-val">${(x.sim*100).toFixed(0)}%</span>
                </div>
              </td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 개선 제안 -->
    <div class="r-card">
      <div class="r-card-hd">개선 제안</div>
      <div class="sug-list">
        ${Object.entries(sugs).map(([cat, text]) => `
        <div class="sug-item">
          <div class="sug-cat">${cat}</div>
          <div class="sug-text">${text}</div>
        </div>`).join('')}
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════════
   FAQ 토글
══════════════════════════════════════════ */
function toggleFaq() {
  const btn  = document.getElementById('btn-faq');
  const wrap = document.getElementById('faq-wrap');
  const open = wrap.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}

function toggleQ(btn) {
  const answer = btn.nextElementSibling;
  const open   = answer.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);

  if (open) {
    let qText = '';
    btn.childNodes.forEach(n => { if (n.nodeType === 3) qText += n.textContent; });
    qText = qText.trim();
    const aEl = answer.querySelector('.faq-a-inner');
    if (qText && aEl) saveQuestion(qText, aEl.textContent.trim());
  }
}

/* ══════════════════════════════════════════
   내가 찾았던 질문 — localStorage
══════════════════════════════════════════ */
const SAVED_KEY = 'ctp_saved_questions';
const MAX_SAVED = 5;

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtTime(d) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function getSaved() {
  try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; }
  catch { return []; }
}

function saveQuestion(question, answer) {
  let saved = getSaved().filter(s => s.question !== question);
  saved.unshift({ question, answer, viewedAt: fmtTime(new Date()) });
  localStorage.setItem(SAVED_KEY, JSON.stringify(saved.slice(0, MAX_SAVED)));
  renderSaved();
}

function deleteSaved(btn) {
  const q = btn.closest('.saved-item').dataset.q;
  const saved = getSaved().filter(s => s.question !== q);
  localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  renderSaved();
}

function clearAllSaved() {
  if (!confirm('저장된 질문을 모두 삭제하시겠습니까?')) return;
  localStorage.removeItem(SAVED_KEY);
  renderSaved();
}

function toggleSaved(btn) {
  const body = btn.closest('.saved-item').querySelector('.saved-item-body');
  const open = body.classList.toggle('open');
  btn.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}

function renderSaved() {
  const saved = getSaved();
  const list  = document.getElementById('saved-list');
  const clearBtn = document.getElementById('saved-clear-btn');

  if (saved.length === 0) {
    list.innerHTML = '<p class="saved-empty">아직 저장된 질문이 없습니다.<br>질문을 클릭하면 여기에 저장됩니다.</p>';
    clearBtn.hidden = true;
    return;
  }

  clearBtn.hidden = false;
  list.innerHTML = saved.map(s => `
    <div class="saved-item" data-q="${escHtml(s.question)}">
      <div class="saved-item-hd">
        <button class="saved-item-q" onclick="toggleSaved(this)" aria-expanded="false">
          <svg class="saved-q-chevron" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          ${escHtml(s.question)}
        </button>
        <button class="saved-del-btn" onclick="deleteSaved(this)" title="삭제" aria-label="삭제">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      <div class="saved-item-body">
        <div class="saved-item-body-inner">
          <p class="saved-item-answer">${escHtml(s.answer)}</p>
          <time class="saved-item-time">확인 시각 ${escHtml(s.viewedAt)}</time>
        </div>
      </div>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderSaved);

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('f-title').addEventListener('input', function() {
    const len = this.value.length;
    const el = document.getElementById('char-count');
    el.textContent = `${len}자`;
    el.className = 'char-count' + (len > 20 ? ' warn' : '');
  });

  document.getElementById('f-emoji').addEventListener('change', function() {
    document.getElementById('emoji-label').textContent = this.checked ? '포함함' : '포함하지 않음';
  });

  document.getElementById('f-title').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') runPredict();
  });
});
