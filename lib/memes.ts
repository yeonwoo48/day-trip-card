export const MOODS = ['move', 'rest'] as const // 돌아다닐래, 쉬다 올래
export type Mood = (typeof MOODS)[number]

// 감자 자세. 그림은 components/day-trip/potato.tsx에 있다.
export type Pose = 'first' | 'swing' | 'tilt' | 'tired' | 'dizzy' | 'guard' | 'run' | 'fallen'

export const PICK_MEMES = {
  none: '이 마을에서는 이장님이 감자임. 이장님이 안 나가서 외출이 없음.',
  move: '운동 많이 된다.',
  rest: '좋~다.',
} as const

export const SHUFFLE_TEXT = {
  title: '오늘의 카드를 섞는 중',
  // 기다린 시간(ms)이 지나면 다음 문구로 바뀐다.
  memes: [
    { after: 0, line: '딸깍 한 번에 하루가 걸려 있음.' },
    { after: 4000, line: '감자가 지도를 거꾸로 들고 있음.' },
    { after: 8000, line: '감자가 신발 끈을 다시 묶는 중.' },
  ],
}

export const CARD_STEPS = [
  { patience: '[###]', pose: 'first', line: '첫 카드 나왔다.', next: '다른 거 (3번 남음)' },
  { patience: '[##-]', pose: 'swing', line: '다 쳐내줄게, 얼마든지.', next: '다른 거 (2번 남음)' },
  { patience: '[#--]', pose: 'tilt', line: '너 은근 까다롭다.', next: '다른 거 (1번 남음)' },
  { patience: '[---]', pose: 'tired', line: '이게 끝임. 진짜임.', next: '본 카드 4장 모아 보기' },
] as const

export const COLLECT_TEXT = {
  title: '이 중에서 골라볼까?',
  line: '기권은 없음.',
}

export const DECIDE_TEXT = {
  title: '오늘은 여기!',
  meme: '난 여기서? 이 카드로 나가는 선택을 해버려.',
  notice: '출발 전에 장소와 운영 시간을 확인해 주세요.',
  restart: '처음부터 다시',
}

export const FAIL_TEXT = {
  title: '지금은 카드를 만들 수 없어요',
  meme: '지금 감자네 난리자베스.',
  retry: '다시 뽑기',
  restart: '처음부터 다시',
}
