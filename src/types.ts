export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export type CharacterType = "dokdori" | "gangchi";

export interface Slogan {
  id: string;
  nickname: string;
  text: string;
  color: string;
  emoji: string;
  x: number; // 스티커 월 내 위치 %
  y: number; // 스티커 월 내 위치 %
  createdAt: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answerIndex: number;
  explain: string;
  hint: string;
}

export interface MapFeature {
  id: string;
  title: string;
  tag: string;
  coords: { x: number; y: number }; // SVG 내 위치 퍼센트
  description: string;
  funFact: string;
  iconName: string;
}
