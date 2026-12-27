export type Grade = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type Operation = 'add' | 'sub' | 'mul' | 'div' | 'remix';
export type GameState = 'menu' | 'playing' | 'result';

export interface Question {
  num1: number;
  num2: number;
  op: Operation;
  answer: number;
  remainder?: number;
  /** チャンス問題（1プレイに1問の追加問題）。成績には数えない */
  chance?: boolean;
  /** この問題だけのヒント（なければ useGame がつくる） */
  hint?: string;
}

export interface AnsweredQuestion extends Question {
  userAnswer: number | null;
  userRemainder?: number | null;
  isCorrect: boolean;
}

// --- 演出モード ---
export type EffectMode = 'calm' | 'hype';
export type EffectIntensity = 'low' | 'normal' | 'max';
export type QuestionCount = 4 | 10 | 20;
/** れんしゅう（問題数を決める）／チャレンジ（時間内に何問とけるか） */
export type PlayMode = 'practice' | 'challenge';
export type ChallengeMinutes = 1 | 2 | 3;
/** 休けいのお知らせまでの分数（0 でお知らせしない） */
export type RestMinutes = 0 | 15 | 30 | 45 | 60;
/** 音の大きさ（%）。0 で鳴らさない */
export type VolumeLevel = 0 | 25 | 50 | 75 | 100;

export interface Settings {
  effectMode: EffectMode;
  intensity: EffectIntensity;
  bgm: boolean;
  questionCount: QuestionCount;
  playMode: PlayMode;
  challengeMinutes: ChallengeMinutes;
  restMinutes: RestMinutes;
  /** BGM の大きさ（マシマシだけ） */
  bgmVolume: VolumeLevel;
  /** 効果音の大きさ（両方のモード） */
  sfxVolume: VolumeLevel;
}
