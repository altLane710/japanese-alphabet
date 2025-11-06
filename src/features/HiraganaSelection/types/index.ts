export interface KanaSymbol {
  kana: string;
  romaji: string;
  translation: string;
}

export interface HiraganaRow {
  name: string;
  symbols: KanaSymbol[];
}

export interface HiraganaData {
  rows: HiraganaRow[];
}
