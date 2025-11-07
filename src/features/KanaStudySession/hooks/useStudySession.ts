import { useState, useEffect, useCallback } from "react";
import { useKanaStore } from "@/shared/stores/kanaStore";
import hiraganaData from "@/features/HiraganaSelection/data/hiragana-data.json";
import type { StudyCardData, StudySessionHook } from "../types";

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const createStudyCards = (): StudyCardData[] => {
  const selectedSymbolIds = useKanaStore.getState().getSelectedSymbols();
  const cards: StudyCardData[] = [];

  selectedSymbolIds.forEach((symbolId) => {
    const [rowIndex, symbolIndex] = symbolId.split("-").map(Number);
    const row = hiraganaData[rowIndex];

    if (row && row.symbols[symbolIndex]) {
      const symbol = row.symbols[symbolIndex];
      cards.push({
        ...symbol,
        id: symbolId,
        rowIndex,
        symbolIndex,
      });
    }
  });

  return cards;
};

export const useStudySession = (): StudySessionHook => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [shuffledCards, setShuffledCards] = useState<StudyCardData[]>([]);
  const [isSessionComplete, setIsSessionComplete] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userStats, setUserStats] = useState({ remembered: 0, forgotten: 0 });

  const selectedSymbolsCount = useKanaStore((state) =>
    state.getSelectedCount()
  );

  const initializeSession = useCallback(() => {
    const cards = createStudyCards();
    const shuffled = shuffleArray(cards);
    setShuffledCards(shuffled);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setIsSessionComplete(false);
    setUserStats({ remembered: 0, forgotten: 0 });
  }, []);

  useEffect(() => {
    if (selectedSymbolsCount > 0) {
      initializeSession();
    } else {
      setIsSessionComplete(true);
    }
  }, [selectedSymbolsCount, initializeSession]);

  const flipCard = useCallback(() => {
    setIsFlipped((prev) => !prev);
  }, []);

  const nextCard = useCallback(
    (isRemembered: boolean) => {
      if (isRemembered) {
        setUserStats((prev) => ({
          ...prev,
          remembered: prev.remembered + 1,
        }));
      } else {
        setUserStats((prev) => ({
          ...prev,
          forgotten: prev.forgotten + 1,
        }));
      }

      setIsFlipped(false);

      setTimeout(() => {
        setCurrentCardIndex((prev) => {
          const nextIndex = prev + 1;
          if (nextIndex >= shuffledCards.length) {
            setIsSessionComplete(true);
            return prev;
          }
          return nextIndex;
        });
      }, 300);
    },
    [shuffledCards.length]
  );

  const restartSession = useCallback(() => {
    const shuffled = shuffleArray(shuffledCards);
    setShuffledCards(shuffled);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setIsSessionComplete(false);
    setUserStats({ remembered: 0, forgotten: 0 });
  }, [shuffledCards]);

  const resetSession = useCallback(() => {
    setShuffledCards([]);
    setCurrentCardIndex(0);
    setIsFlipped(false);
    setIsSessionComplete(true);
    setUserStats({ remembered: 0, forgotten: 0 });
  }, []);

  return {
    currentCardIndex,
    shuffledCards,
    isSessionComplete,
    isFlipped,
    userStats,
    flipCard,
    nextCard,
    restartSession,
    resetSession,
  };
};
