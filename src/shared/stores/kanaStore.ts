import { create } from "zustand";

export interface KanaStore {
  selectedSymbols: Set<string>;

  toggleSymbol: (symbolId: string) => void;
  selectRow: (symbolIds: string[]) => void;
  clearSelection: () => void;
  isSelected: (symbolId: string) => boolean;
  getSelectedCount: () => number;
  getSelectedSymbols: () => string[];
  getSelectedSymbolsByRow: (rowIndex: number) => string[];
}

const generateSymbolId = (rowIndex: number, symbolIndex: number): string =>
  `${rowIndex}-${symbolIndex}`;

export const useKanaStore = create<KanaStore>((set, get) => ({
  selectedSymbols: new Set(),

  toggleSymbol: (symbolId: string) => {
    const { selectedSymbols } = get();
    const newSelectedSymbols = new Set(selectedSymbols);

    if (newSelectedSymbols.has(symbolId)) {
      newSelectedSymbols.delete(symbolId);
    } else {
      newSelectedSymbols.add(symbolId);
    }

    set({ selectedSymbols: newSelectedSymbols });
  },

  selectRow: (symbolIds: string[]) => {
    const { selectedSymbols } = get();
    const newSelectedSymbols = new Set(selectedSymbols);

    const allSelected = symbolIds.every((symbolId) =>
      newSelectedSymbols.has(symbolId)
    );

    if (allSelected) {
      symbolIds.forEach((symbolId) => {
        newSelectedSymbols.delete(symbolId);
      });
    } else {
      symbolIds.forEach((symbolId) => {
        newSelectedSymbols.add(symbolId);
      });
    }

    set({ selectedSymbols: newSelectedSymbols });
  },

  clearSelection: () => {
    set({ selectedSymbols: new Set() });
  },

  isSelected: (symbolId: string) => {
    const { selectedSymbols } = get();
    return selectedSymbols.has(symbolId);
  },

  getSelectedCount: () => {
    const { selectedSymbols } = get();
    return selectedSymbols.size;
  },

  getSelectedSymbols: () => {
    const { selectedSymbols } = get();
    return Array.from(selectedSymbols);
  },

  getSelectedSymbolsByRow: (rowIndex: number) => {
    const { selectedSymbols } = get();
    return Array.from(selectedSymbols).filter((id) =>
      id.startsWith(`${rowIndex}-`)
    );
  },
}));

export const createSymbolId = generateSymbolId;

export const createRowSymbolIds = (
  rowIndex: number,
  symbolsCount: number
): string[] => {
  return Array.from({ length: symbolsCount }, (_, index) =>
    generateSymbolId(rowIndex, index)
  );
};
