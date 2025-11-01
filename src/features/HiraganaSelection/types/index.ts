export interface HiraganaSymbol {
  hiragana: string;
  romaji: string;
  translation: string;
}

export interface HiraganaRow {
  name: string;
  symbols: HiraganaSymbol[];
}

export interface HiraganaData {
  rows: HiraganaRow[];
}
