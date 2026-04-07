export type HackerTypeKey = "explorer" | "diver" | "experimenter" | "architect" | "pragmatist" | "connector";

export interface Choice {
  text: string;
  weights: Partial<Record<HackerTypeKey, number>>;
  mode: "clear" | "latent";
}

export interface Question {
  id: string;
  scenario: string;
  choices: Choice[];
}

// 20문항 · 4선택지 (clear 2 + latent 2 기본 구성)
// clear도 현실적이고 날것의 말투, latent는 무기력/수동적이지만 유형이 드러남
// latent 선택이 과반이면 "잠재적 ○○" 결과 표시

export const questions: Question[] = [
  // ━━ 호기심 & 탐색 ━━

  {
    id: "q1",
    scenario: "유튜브에서 한 번도 본 적 없는 분야의 영상이 떴다.",
    choices: [
      { text: "어 뭐야 이거? 하고 눌렀다가 관련 영상까지 정신없이 봄", weights: { explorer: 3 }, mode: "clear" },
      { text: "오 재밌겠다 하고 바로 따라해보고 싶어짐", weights: { experimenter: 3 }, mode: "clear" },
      { text: "끌리긴 한데 보다가 중간에 딴 영상으로 넘어감", weights: { experimenter: 2, explorer: 1 }, mode: "latent" },
      { text: "별 관심 없으면 그냥 스크롤 내림", weights: { pragmatist: 2, diver: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q2",
    scenario: "서점에서 한 시간을 보내게 됐다.",
    choices: [
      { text: "원래 안 보던 코너까지 기웃기웃하다가 시간 다 감", weights: { explorer: 3 }, mode: "clear" },
      { text: "일단 목차부터 훑어보고, 정리 잘 된 책 위주로 고름", weights: { architect: 3 }, mode: "clear" },
      { text: "폰 보다가 시간 다 감", weights: { connector: 2, experimenter: 1 }, mode: "latent" },
      { text: "베스트셀러만 슬쩍 보고 카페로 감", weights: { pragmatist: 2, explorer: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q3",
    scenario: "수업에서 처음 듣는 복잡한 개념이 나왔다.",
    choices: [
      { text: "수업 끝나도 머릿속에서 계속 맴돔. 찜찜해서 검색함", weights: { diver: 3 }, mode: "clear" },
      { text: "설명만 듣는 건 답답해서 예제라도 직접 풀어봄", weights: { experimenter: 3 }, mode: "clear" },
      { text: "일단 받아적긴 하는데 나중에 다시 보진 않음", weights: { architect: 2, pragmatist: 1 }, mode: "latent" },
      { text: "모르겠으면 옆 사람한테 \"이거 뭔 소리야\" 함", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q4",
    scenario: "관심 가는 주제가 생겼는데, 뭐부터 할지 모르겠다.",
    choices: [
      { text: "이것저것 검색하면서 감 잡아봄. 탭이 20개씩 열림", weights: { explorer: 3 }, mode: "clear" },
      { text: "그 분야 하는 사람 찾아가거나 단톡방에 들어감", weights: { connector: 3 }, mode: "clear" },
      { text: "관심은 가는데 뭘 해야 할지 몰라서 결국 안 함", weights: { diver: 2, architect: 1 }, mode: "latent" },
      { text: "한두 번 검색하다 귀찮아서 접음", weights: { experimenter: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  // ━━ 공부 & 문제 해결 ━━

  {
    id: "q5",
    scenario: "과제를 하다가 완전히 막혔다.",
    choices: [
      { text: "짜증나는데 안 풀리면 더 못 놓겠음. 밤새서라도 답 찾음", weights: { diver: 3 }, mode: "clear" },
      { text: "이 방법 안 되면 저 방법. 일단 이것저것 시도해봄", weights: { experimenter: 3 }, mode: "clear" },
      { text: "일단 다른 거 하다가 마감 직전에 다시 봄", weights: { pragmatist: 2, experimenter: 1 }, mode: "latent" },
      { text: "친구한테 \"야 이거 어떻게 했어?\" 하고 물어봄", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q6",
    scenario: "시험 범위가 넓어서 막막하다.",
    choices: [
      { text: "일단 뭐가 있는지 목차라도 정리해야 마음이 놓임", weights: { architect: 3 }, mode: "clear" },
      { text: "어려운 파트를 골라서 거기만 확실히 이해하고 감", weights: { diver: 3 }, mode: "clear" },
      { text: "요약본 구해서 버티기 모드로 감", weights: { pragmatist: 2, connector: 1 }, mode: "latent" },
      { text: "공부할 엄두가 안 나서 미루다가 벼락치기함", weights: { experimenter: 2, explorer: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q7",
    scenario: "뭔가를 만들어봤는데 결과가 기대 이하다.",
    choices: [
      { text: "어디서 꼬였는지 처음부터 하나씩 뜯어봄", weights: { diver: 2, architect: 1 }, mode: "clear" },
      { text: "솔직하게 말해줄 사람한테 보여줌", weights: { connector: 3 }, mode: "clear" },
      { text: "뭐 이 정도면 됐지 하고 넘어감", weights: { pragmatist: 2, experimenter: 1 }, mode: "latent" },
      { text: "아쉽긴 한데 고칠 엄두가 안 나서 그냥 둠", weights: { diver: 2, explorer: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q8",
    scenario: "뭔가를 배웠는데 아직 확실히 이해가 안 된다.",
    choices: [
      { text: "이해 안 되면 찝찝해서 계속 찾아봄", weights: { diver: 3 }, mode: "clear" },
      { text: "다른 자료 찾아서 비교해봄. 설명 방식이 다르면 이해될 때가 있어서", weights: { explorer: 3 }, mode: "clear" },
      { text: "시험에 안 나오면 넘어감", weights: { pragmatist: 3 }, mode: "latent" },
      { text: "누가 쉽게 설명해주면 좋겠다고 생각함", weights: { connector: 2, architect: 1 }, mode: "latent" },
    ],
  },

  // ━━ 팀 & 실행 ━━

  {
    id: "q9",
    scenario: "팀 프로젝트에서 방향을 정해야 한다.",
    choices: [
      { text: "누가 뭐 할지 정하고 일정 짜야 안 꼬임", weights: { architect: 3 }, mode: "clear" },
      { text: "다들 어떻게 하고 싶은지 먼저 물어봄", weights: { connector: 3 }, mode: "clear" },
      { text: "누가 정해주면 그거 따라감", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
      { text: "아무도 안 정하면 답답해서 대충이라도 정함", weights: { architect: 2, experimenter: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q10",
    scenario: "팀에서 의견이 갈리고 있다.",
    choices: [
      { text: "둘 다 장단점이 있으니까 비교 정리해봄", weights: { architect: 3 }, mode: "clear" },
      { text: "말로만 하지 말고 빠르게 둘 다 해보자고 함", weights: { experimenter: 3 }, mode: "clear" },
      { text: "솔직히 뭐든 빨리 정해졌으면 좋겠음", weights: { pragmatist: 2, experimenter: 1 }, mode: "latent" },
      { text: "분위기 안 좋아질까 봐 그냥 다수 따라감", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q11",
    scenario: "새로운 앱이나 도구를 처음 쓰게 됐다.",
    choices: [
      { text: "이것저것 눌러보면서 몸으로 익힘. 설명서 안 봄", weights: { experimenter: 3 }, mode: "clear" },
      { text: "공식 가이드나 문서를 먼저 한 번 훑어봄", weights: { architect: 2, diver: 1 }, mode: "clear" },
      { text: "누가 알려주면 그때 배움", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
      { text: "기본 기능만 대충 쓰고 더 안 봄", weights: { pragmatist: 2, explorer: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q12",
    scenario: "작업이 예상보다 커지고 있다.",
    choices: [
      { text: "범위 다시 쪼개고 우선순위부터 다시 정함", weights: { architect: 3 }, mode: "clear" },
      { text: "좀 대충이라도 일단 끝내는 게 먼저임", weights: { pragmatist: 3 }, mode: "clear" },
      { text: "슬슬 의욕이 빠지면서 손이 느려짐", weights: { diver: 2, explorer: 1 }, mode: "latent" },
      { text: "누가 같이 해줬으면 좋겠다고 생각함", weights: { connector: 2, experimenter: 1 }, mode: "latent" },
    ],
  },

  // ━━ 아이디어 & 발견 ━━

  {
    id: "q13",
    scenario: "아이디어가 떠올랐다. 되긴 할까?",
    choices: [
      { text: "일단 해봄. 되는지는 해봐야 앎", weights: { experimenter: 3 }, mode: "clear" },
      { text: "바로 하기보다 가능한 범위부터 정리하고 시작함", weights: { architect: 3 }, mode: "clear" },
      { text: "머릿속으로만 생각하다 흐지부지됨", weights: { diver: 2, explorer: 1 }, mode: "latent" },
      { text: "\"나 이런 거 해볼까?\" 하고 반응만 떠봄", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q14",
    scenario: "잘하는 사람을 보면 드는 첫 생각은?",
    choices: [
      { text: "저 사람은 뭘 얼마나 했길래 저렇게 된 건지 궁금함", weights: { diver: 2, explorer: 1 }, mode: "clear" },
      { text: "저 사람이랑 한번 얘기해보고 싶음", weights: { connector: 3 }, mode: "clear" },
      { text: "대단하긴 한데 나랑은 다른 세계 같음", weights: { diver: 2, architect: 1 }, mode: "latent" },
      { text: "솔직히 별 감흥 없음. 나는 나니까", weights: { pragmatist: 2, experimenter: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q15",
    scenario: "친구가 자기가 만든 걸 보여주면서 의견을 물어왔다.",
    choices: [
      { text: "여기 구조가 좀 아쉬운데? 하고 개선점을 짚어줌", weights: { architect: 3 }, mode: "clear" },
      { text: "비슷한 거 본 적 있는데 하면서 다른 사례 찾아서 비교해줌", weights: { explorer: 3 }, mode: "clear" },
      { text: "\"오 대박\" 하고 리액션은 해주는데 깊게 안 봄", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
      { text: "봐주긴 하는데 솔직히 별 관심 없음", weights: { pragmatist: 2, diver: 1 }, mode: "latent" },
    ],
  },

  // ━━ 사회적 상황 ━━

  {
    id: "q16",
    scenario: "모임에서 내가 잘 아는 주제가 화제가 됐다.",
    choices: [
      { text: "신나서 디테일까지 줄줄이 얘기함. 멈추질 못함", weights: { diver: 3 }, mode: "clear" },
      { text: "관련된 재밌는 뒷이야기나 TMI를 꺼냄", weights: { explorer: 3 }, mode: "clear" },
      { text: "아는 건 많은데 굳이 나서서 말하진 않음", weights: { diver: 2, architect: 1 }, mode: "latent" },
      { text: "누가 물어보면 말하는데 먼저 꺼내진 않음", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q17",
    scenario: "마감이 코앞인데 아직 끝나지 않았다.",
    choices: [
      { text: "남은 시간 계산하고 뭐부터 할지 다시 정리함", weights: { architect: 3 }, mode: "clear" },
      { text: "되는 것부터 일단 밀어붙임. 생각은 나중에", weights: { pragmatist: 2, experimenter: 1 }, mode: "clear" },
      { text: "불안한데 손은 안 움직이고 폰만 봄", weights: { explorer: 2, experimenter: 1 }, mode: "latent" },
      { text: "같이 하는 사람한테 \"어디까지 했어?\" 먼저 물어봄", weights: { connector: 2, pragmatist: 1 }, mode: "latent" },
    ],
  },

  // ━━ 성장 & 자기인식 ━━

  {
    id: "q18",
    scenario: "요즘 성장이 멈춘 느낌이 든다.",
    choices: [
      { text: "완전 새로운 걸 접해봄. 자극이라도 받아야 하니까", weights: { explorer: 3 }, mode: "clear" },
      { text: "지금 하는 걸 더 깊이 파봄. 아직 다 못 판 거 같아서", weights: { diver: 3 }, mode: "clear" },
      { text: "그런 생각 자체를 별로 안 해봄", weights: { experimenter: 2, pragmatist: 1 }, mode: "latent" },
      { text: "느끼긴 하는데 뭘 해야 할지 모르겠음", weights: { architect: 2, connector: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q19",
    scenario: "뭔가를 잘 해냈을 때, 가장 뿌듯한 순간은?",
    choices: [
      { text: "아 이래서 이렇게 되는 거구나! 하고 이해한 순간", weights: { diver: 3 }, mode: "clear" },
      { text: "전혀 상관없어 보이던 것들이 연결되는 순간", weights: { explorer: 3 }, mode: "clear" },
      { text: "그냥 끝났다는 것 자체가 좋음", weights: { pragmatist: 2, experimenter: 1 }, mode: "latent" },
      { text: "같이 한 사람들이랑 나눌 때", weights: { connector: 2, architect: 1 }, mode: "latent" },
    ],
  },

  {
    id: "q20",
    scenario: "나를 가장 성장시킨 건?",
    choices: [
      { text: "일단 부딪혀본 시행착오들. 실패가 제일 많이 가르쳐줌", weights: { experimenter: 3 }, mode: "clear" },
      { text: "하나를 끝까지 파본 경험. 깊이 가보니까 보이는 게 달라짐", weights: { diver: 2, architect: 1 }, mode: "clear" },
      { text: "솔직히 아직 뭐가 나를 성장시켰는지 모르겠음", weights: { explorer: 2, diver: 1 }, mode: "latent" },
      { text: "억지로라도 해야 하는 상황에 놓였을 때", weights: { pragmatist: 2, connector: 1 }, mode: "latent" },
    ],
  },
];
