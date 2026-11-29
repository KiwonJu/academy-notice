// =====================================================
// 이 파일만 수정하면 홈페이지 내용이 바뀝니다.
//
// 글 하나 추가하는 방법: 해당 반/메뉴의 [ ] 안에 아래 형식으로 추가
//   { date: "2026-12-01", title: "제목", body: "내용" },
//
// - 날짜가 최신인 글이 위에 표시됩니다.
// - body 안에서 줄을 바꾸려면 \n 을 쓰세요.
// - http로 시작하는 주소는 자동으로 링크가 됩니다.
// - 메뉴: notice(공지사항) progress(진도) homework(과제) test(테스트) solution(문제 풀이 노트)
// =====================================================

const DATA = {
  phys2: {
    name: "고2물리",
    notice: [
      { date: "2026-11-29", title: "12월 수업 일정 안내", body: "12월에는 매주 화·목 오후 7시에 수업합니다.\n12/25(목)은 휴강입니다." },
    ],
    // 진도는 적힌 순서대로 보이고, 제목을 누르면 내용이 펼쳐집니다. (date는 생략 가능)
    progress: [
      { title: "1주차", body: "1주차 상세 설명을 입력하세요." },
      { title: "2주차", body: "2주차 상세 설명을 입력하세요." },
      { title: "3주차", body: "3주차 상세 설명을 입력하세요." },
      { title: "4주차", body: "4주차 상세 설명을 입력하세요." },
      { title: "5주차", body: "5주차 상세 설명을 입력하세요." },
      { title: "6주차", body: "6주차 상세 설명을 입력하세요." },
      { title: "7주차", body: "7주차 상세 설명을 입력하세요." },
      { title: "8주차", body: "8주차 상세 설명을 입력하세요." },
      { title: "9주차", body: "9주차 상세 설명을 입력하세요." },
      { title: "10주차", body: "10주차 상세 설명을 입력하세요." },
    ],
    homework: [
      { date: "2026-11-27", title: "운동량 문제 풀기", body: "교재 p.98 ~ p.101 전부\n제출: 12/2(화) 수업 시작 전" },
    ],
    test: [
      { date: "2026-12-04", title: "역학 단원 테스트", body: "범위: 뉴턴 운동 법칙 ~ 운동량\n시간: 30분" },
    ],
    solution: [],
  },

  phys2intro: {
    name: "고2물리입문",
    notice: [],
    progress: [],
    homework: [],
    test: [],
    solution: [],
  },

  em3: {
    name: "고3전자기",
    notice: [
      { date: "2026-11-28", title: "보강 안내", body: "11/30(일) 오후 2시 보강이 있습니다." },
    ],
    progress: [],
    homework: [],
    test: [],
    solution: [],
  },

  sci3s: {
    name: "고3통합과학S",
    notice: [],
    progress: [],
    homework: [],
    test: [],
    solution: [],
  },

  sci3j: {
    name: "고3통합과학J",
    notice: [],
    progress: [],
    homework: [],
    test: [],
    solution: [],
  },
};
