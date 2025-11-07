import type { KanaSymbol } from "@/features/HiraganaSelection/types";

export interface StudyCardData extends KanaSymbol {
  id: string;
  rowIndex: number;
  symbolIndex: number;
}

export interface StudySessionState {
  currentCardIndex: number;
  shuffledCards: StudyCardData[];
  isSessionComplete: boolean;
  isFlipped: boolean;
  userStats: {
    remembered: number;
    forgotten: number;
  };
}

export interface StudySessionActions {
  flipCard: () => void;
  nextCard: (isRemembered: boolean) => void;
  restartSession: () => void;
  resetSession: () => void;
}

export type StudySessionHook = StudySessionState & StudySessionActions;

export type SessionActionType = "restart" | "select-kana" | "home";
