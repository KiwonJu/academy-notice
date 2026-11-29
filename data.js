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
    progress: [
      { date: "2026-11-27", title: "운동량과 충격량", body: "교재 p.84 ~ p.97 완료" },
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
