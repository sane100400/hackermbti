import type { HackerTypeKey } from "./questions";

export interface HackerType {
  key: HackerTypeKey;
  name: string;
  alias: string;
  emoji: string;
  tagline: string;
  description: string;
  traits: string[];
  strengths: string[];
  blindspot: string;
  growthTip: string;
  quote: string;
  color: string;
  basis: string;
  // 잠재 모드 전용
  latentName: string;
  latentAlias: string;
  latentTagline: string;
  latentDescription: string;
  latentTraits: string[];
  latentStrengths: string[];
  latentBlindspot: string;
  latentGrowthTip: string;
  latentQuote: string;
}

export const hackerTypes: Record<HackerTypeKey, HackerType> = {
  explorer: {
    key: "explorer",
    name: "탐구자",
    alias: "The Explorer",
    emoji: "🔭",
    tagline: "모르는 게 나오면 눈이 반짝인다",
    description:
      "배움 자체가 보상인 사람. 새로운 기술, 새로운 분야, 아직 가보지 않은 길에 본능적으로 끌린다. 하나를 깊이 파기보다는 넓게 탐험하면서 분야 간 연결고리를 발견하는 데 강하다. \"이건 뭐지?\"라는 호기심이 모든 학습의 시작점이다.",
    traits: ["넓은 호기심", "빠른 학습", "연결적 사고", "트렌드 감지"],
    strengths: ["새로운 분야를 빠르게 흡수하는 능력", "서로 다른 기술 사이의 공통점을 찾아내는 통찰"],
    blindspot: "관심사가 자주 바뀌어서 하나를 깊게 가져가기 어려울 수 있다",
    growthTip: "가장 흥미로운 분야 하나를 정해서 3개월만 깊이 파보는 경험이 필요할 수 있어요",
    quote: "연결되지 않던 점들이 이어지는 순간이 가장 짜릿하다.",
    color: "#06B6D4",
    basis: "Litman의 I-type 호기심(흥미형 인식적 호기심) + Kolb의 확산형(Diverger) 학습 양식",
    // 잠재
    latentName: "잠재적 탐구자",
    latentAlias: "The Hidden Explorer",
    latentTagline: "흥미는 있는데 아직 빠져본 적이 없다",
    latentDescription:
      "사실 관심 가는 건 많다. 유튜브 알고리즘에 이끌려 이것저것 보기도 하고, 신기한 건 눈에 들어온다. 근데 그걸 깊이 파거나 직접 해본 적은 별로 없다. 시작하는 법을 모르거나, 혼자 하기엔 막막하거나, 그냥 귀찮았을 수도 있다. 하지만 당신의 호기심은 진짜다 — 아직 불이 안 붙었을 뿐이다.",
    latentTraits: ["숨은 호기심", "관심사 다양", "자극에 반응", "잠재적 연결력"],
    latentStrengths: ["관심 범위가 넓어서 한 번 불붙으면 빠르게 확장할 수 있는 잠재력", "다양한 분야를 얕게나마 접해본 경험이 나중에 연결고리가 된다"],
    latentBlindspot: "\"나중에 봐야지\"가 습관이 되면 영원히 시작을 못 할 수 있다",
    latentGrowthTip: "거창하게 시작하지 마세요. 지금 가장 끌리는 키워드 하나만 검색해서 15분만 읽어보세요. 그게 시작이에요",
    latentQuote: "호기심은 이미 있다. 부족한 건 첫 클릭뿐이다.",
  },
  diver: {
    key: "diver",
    name: "몰입자",
    alias: "The Deep Diver",
    emoji: "🔬",
    tagline: "끝까지 파야 직성이 풀린다",
    description:
      "모르는 게 있으면 해결될 때까지 놓지 못하는 사람. 표면적인 이해로는 만족하지 못하고, \"왜?\"를 반복하면서 본질에 도달해야 한다. 하나의 주제에 깊이 몰입하는 능력이 탁월하며, 남들이 지나치는 디테일에서 핵심을 발견한다.",
    traits: ["깊은 몰입", "끈질긴 추적", "본질 추구", "디테일 감각"],
    strengths: ["하나의 주제를 전문가 수준으로 끌어올리는 집중력", "다른 사람이 놓치는 근본 원인을 찾아내는 능력"],
    blindspot: "너무 깊이 빠져서 큰 그림을 놓치거나 시간 배분에 실패할 수 있다",
    growthTip: "몰입 전에 타임박스를 정해두면 깊이와 효율을 동시에 챙길 수 있어요",
    quote: "표면만 훑으면 진짜 중요한 건 절대 보이지 않는다.",
    color: "#6366F1",
    basis: "Litman의 D-type 호기심(결핍형 인식적 호기심) + Biggs의 깊은 학습 접근(Deep Approach)",
    // 잠재
    latentName: "잠재적 몰입자",
    latentAlias: "The Hidden Diver",
    latentTagline: "마음속으론 끝까지 알고 싶은데 시작을 못 한다",
    latentDescription:
      "대충 이해하고 넘어가면 뭔가 찜찜하다. 제대로 모르는 게 불편하고, 속으로는 \"이게 진짜 왜 이런 거지?\"라는 생각이 맴돈다. 근데 막상 파볼 엄두가 안 나거나, 어디서부터 파야 할지 모르겠어서 그냥 넘어간다. 당신에겐 깊이 파고드는 DNA가 있다 — 아직 방법을 못 찾았을 뿐이다.",
    latentTraits: ["내면의 꼼꼼함", "찜찜함 감지", "잠재적 집중력", "완벽주의 성향"],
    latentStrengths: ["대충 넘어가지 못하는 성격이 깊이 있는 전문성의 씨앗", "남들이 안 궁금한 것도 궁금해하는 감각이 있다"],
    latentBlindspot: "\"모르면 불편한데 알아보긴 귀찮다\"가 반복되면 만성적 답답함이 된다",
    latentGrowthTip: "궁금한 게 생기면 그 자리에서 5분만 검색해보세요. 5분이 30분이 되는 날이 올 거예요",
    latentQuote: "찜찜함을 무시하지 마라. 그게 깊이의 시작이다.",
  },
  experimenter: {
    key: "experimenter",
    name: "실험가",
    alias: "The Experimenter",
    emoji: "🧪",
    tagline: "일단 해봐야 알 수 있다",
    description:
      "이론보다 경험, 계획보다 실행이 먼저인 사람. 실패를 두려워하지 않고 직접 부딪혀보면서 배운다. \"해봤는데 안 됐다\"는 \"해보지도 않았다\"보다 항상 낫다고 믿는다. 시행착오 속에서 가장 빠르게 성장하는 타입.",
    traits: ["실행력", "실패 내성", "적응력", "경험적 학습"],
    strengths: ["빠르게 시도하고 피드백으로 방향을 수정하는 능력", "불확실한 상황에서도 일단 움직이는 추진력"],
    blindspot: "같은 실수를 반복하지 않으려면 실패를 되돌아보는 시간이 필요하다",
    growthTip: "시도 후 5분만 회고하는 습관을 들이면 시행착오의 가치가 배가 돼요",
    quote: "백 번 읽는 것보다 한 번 해보는 게 낫다.",
    color: "#F97316",
    basis: "Kolb의 적응형(Accommodator) + Dweck의 성장 마인드셋(Growth Mindset)",
    // 잠재
    latentName: "잠재적 실험가",
    latentAlias: "The Hidden Experimenter",
    latentTagline: "해보고 싶긴 한데 아직 첫 발을 못 뗐다",
    latentDescription:
      "뭔가를 직접 만져보고 싶고, 이론만 듣는 건 답답하다. 근데 막상 시작하려면 \"실패하면 어쩌지\", \"이거 맞나\" 같은 생각이 먼저 든다. 그래서 보다가 중간에 빠지거나, 시작만 하고 끝을 못 보는 경우가 많다. 하지만 당신은 경험으로 배우는 사람이다 — 한 번만 제대로 해보면 불이 붙을 타입이다.",
    latentTraits: ["잠재적 실행력", "감각적 학습", "도전 욕구", "시작은 하는 편"],
    latentStrengths: ["몸으로 부딪혀야 진짜 배운다는 감각을 이미 알고 있다", "완벽하지 않아도 일단 시도하는 잠재적 추진력이 있다"],
    latentBlindspot: "시작만 하고 끝을 못 보는 패턴이 반복되면 자신감이 떨어질 수 있다",
    latentGrowthTip: "크게 시작하지 마세요. \"10분 안에 끝나는 작은 실험\" 하나만 해보세요. 완주 경험이 다음 시도를 만듭니다",
    latentQuote: "완벽한 준비는 없다. 작게라도 시작한 사람이 이긴다.",
  },
  architect: {
    key: "architect",
    name: "설계자",
    alias: "The Architect",
    emoji: "📐",
    tagline: "구조가 잡혀야 움직인다",
    description:
      "큰 그림을 먼저 그리고, 체계적으로 접근하는 사람. 학습도, 문제 해결도, 프로젝트도 — 전체 구조를 이해한 후에 세부로 들어간다. 자기 학습 과정을 스스로 설계하고 점검하는 메타인지 능력이 높다. 혼란 속에서 질서를 만드는 타입.",
    traits: ["체계적 사고", "구조화 능력", "높은 메타인지", "자기 주도 학습"],
    strengths: ["복잡한 문제를 구조화하여 단순하게 만드는 능력", "자신의 학습 과정을 스스로 설계하고 평가하는 자기인식"],
    blindspot: "완벽한 설계를 추구하다 시작 자체가 늦어질 수 있다",
    growthTip: "80%짜리 설계로 시작하고 나머지는 하면서 채우는 연습이 도움이 돼요",
    quote: "좋은 구조 위에서는 모든 것이 자연스럽게 흘러간다.",
    color: "#4F7CFF",
    basis: "Kolb의 수렴형(Assimilator) + Schraw & Dennison의 메타인지 자각(MAI)",
    // 잠재
    latentName: "잠재적 설계자",
    latentAlias: "The Hidden Architect",
    latentTagline: "정리 안 되면 불편한데, 정리할 힘은 없다",
    latentDescription:
      "혼란스러운 상황이 불편하다. 뭔가 체계가 없으면 답답하고, 속으로는 \"이걸 좀 정리하면 되는데...\"라고 생각한다. 근데 막상 그걸 자기가 하려면 에너지가 없거나 귀찮다. 결국 혼란 속에서 묵묵히 견디거나 누가 정리해주길 바라게 된다. 당신에겐 구조를 보는 눈이 있다 — 아직 손을 안 쓰고 있을 뿐이다.",
    latentTraits: ["내면의 체계 욕구", "혼란 감지력", "잠재적 기획력", "정리 본능"],
    latentStrengths: ["혼란 속에서 \"이건 아닌데\"를 감지하는 감각이 있다", "구조를 한 번 잡으면 효율이 크게 올라갈 잠재력을 가지고 있다"],
    latentBlindspot: "\"누가 정리해줬으면\" 하는 마음이 계속되면 자기 주도성이 약해질 수 있다",
    latentGrowthTip: "거창한 계획 말고, 할 일 3개만 메모하는 것부터 시작하세요. 작은 정리가 큰 구조의 시작이에요",
    latentQuote: "정리 안 된 게 불편하다면, 이미 설계자의 눈을 가진 거다.",
  },
  pragmatist: {
    key: "pragmatist",
    name: "실용주의자",
    alias: "The Pragmatist",
    emoji: "🛠️",
    tagline: "쓸 수 있어야 의미가 있다",
    description:
      "\"이걸 어디에 쓸 수 있지?\"가 학습의 출발점인 사람. 이론 자체보다 실제 적용 가능성에 관심이 있고, 현실 문제를 해결하는 데 초점을 맞춘다. 효율을 중시하고, 검증된 방법을 선호하며, 결과물로 말하는 타입.",
    traits: ["결과 중심", "효율 추구", "현실 감각", "적용 능력"],
    strengths: ["배운 것을 실무에 바로 연결하는 실행력", "제한된 시간 안에서 최선의 결과를 내는 효율성"],
    blindspot: "당장 쓸모없어 보이는 학습을 건너뛰다 장기적 성장이 정체될 수 있다",
    growthTip: "\"지금은 필요 없지만 재밌어 보이는\" 주제에 일주일에 1시간을 투자해보세요",
    quote: "동작하지 않는 완벽한 이론보다 동작하는 80%가 낫다.",
    color: "#10B981",
    basis: "Vermunt의 적용 지향 학습(Application-directed) + Kolb의 수렴형(Converger)",
    // 잠재
    latentName: "잠재적 실용주의자",
    latentAlias: "The Hidden Pragmatist",
    latentTagline: "쓸모없는 건 하기 싫은데, 쓸모 있는 걸 아직 못 찾았다",
    latentDescription:
      "\"이게 나한테 무슨 의미가 있지?\"라는 필터가 강하다. 그래서 당장 쓸 데 없어 보이는 건 손이 안 가고, 학교 수업도 \"이거 어디에 쓰나\" 싶으면 집중이 안 된다. 무기력해 보일 수 있지만, 사실 동기 부여의 조건이 명확한 사람이다. 쓸모를 발견하는 순간 누구보다 빠르게 움직일 수 있다.",
    latentTraits: ["숨은 효율 감각", "의미 기반 동기", "쓸모 필터링", "잠재적 실행력"],
    latentStrengths: ["쓸모를 발견하면 빠르게 몰입하는 효율형 인간", "쓸데없는 것에 시간 안 쓰는 본능이 나중에 장점이 된다"],
    latentBlindspot: "\"쓸모 없음\" 판단이 너무 빨라서 실제로 유용한 것도 놓칠 수 있다",
    latentGrowthTip: "\"이거 배우면 뭘 할 수 있을까?\"를 먼저 검색해보세요. 쓸모를 발견하면 공부가 아니라 수단이 됩니다",
    latentQuote: "의미를 모르겠으면 움직이기 싫은 게 당연하다. 의미를 먼저 찾아라.",
  },
  connector: {
    key: "connector",
    name: "연결자",
    alias: "The Connector",
    emoji: "🌐",
    tagline: "같이 하면 더 멀리 간다",
    description:
      "함께 배우고 나누면서 성장하는 사람. 가르치는 과정에서 자신의 이해도 깊어진다는 걸 경험으로 알고 있다. 스터디를 만들고, 지식을 공유하고, 사람들을 연결한다. 기술 커뮤니티의 자연스러운 허브 역할을 하는 타입.",
    traits: ["소통 능력", "지식 공유", "커뮤니티 감각", "협업 지향"],
    strengths: ["가르치면서 자신의 이해를 검증하는 학습 능력", "다양한 관점을 모아 더 나은 답을 찾아내는 협업력"],
    blindspot: "혼자 깊이 파는 시간이 부족해질 수 있다",
    growthTip: "일주일 중 하루는 \"나만의 학습 시간\"으로 확보해보세요",
    quote: "설명할 수 없으면 진짜 아는 게 아니다.",
    color: "#EAB308",
    basis: "자기결정이론(SDT)의 관계성 욕구 + Vermunt의 협력적 학습(Cooperative Learning)",
    // 잠재
    latentName: "잠재적 연결자",
    latentAlias: "The Hidden Connector",
    latentTagline: "혼자는 외롭고, 같이하고 싶은데 먼저 말 못 건다",
    latentDescription:
      "혼자 하면 금방 지치고, 누가 같이 해주면 훨씬 잘 되는 타입이다. 근데 먼저 사람을 모으거나 말을 꺼내는 건 어렵다. 그래서 누가 불러주면 가고, 묻어가는 식으로 참여하게 된다. 사실 당신은 함께할 때 가장 빛나는 사람이다 — 그 \"같이\"를 자기가 만들 수 있다는 걸 아직 모를 뿐이다.",
    latentTraits: ["관계 의존 학습", "숨은 소통 욕구", "팔로워십", "잠재적 허브"],
    latentStrengths: ["같이 하면 배로 잘 되는 협업형 인간이라는 걸 이미 본능적으로 안다", "사람들 사이에서 자연스럽게 분위기를 읽는 감각이 있다"],
    latentBlindspot: "\"누가 불러주면\" 하고 기다리는 습관이 계속되면 기회 자체가 줄어든다",
    latentGrowthTip: "\"같이 공부할 사람?\" 한 마디만 카톡에 던져보세요. 생각보다 많은 사람이 같은 마음입니다",
    latentQuote: "먼저 손 내밀기가 어려울 뿐이지, 같이 하면 잘하는 사람이다.",
  },
};

export interface TypeResult {
  type: HackerTypeKey;
  isLatent: boolean;
}

export function calculateType(
  scores: Record<HackerTypeKey, number>,
  latentCount: number,
): TypeResult {
  let maxKey: HackerTypeKey = "explorer";
  let maxScore = -1;

  for (const [key, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      maxKey = key as HackerTypeKey;
    }
  }

  return {
    type: maxKey,
    isLatent: latentCount >= 6, // 20문항 중 6개 이상이 latent이면 잠재 모드
  };
}

export function getRanking(scores: Record<HackerTypeKey, number>): HackerTypeKey[] {
  return (Object.entries(scores) as [HackerTypeKey, number][])
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => key);
}

export function getMaxPossible(): number {
  return 40;
}
