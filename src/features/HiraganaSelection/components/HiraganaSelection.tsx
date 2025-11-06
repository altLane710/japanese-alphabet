import { useState } from "react";

import {
  Box,
  Grid,
  Typography,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";

import { ExpandMore } from "@mui/icons-material";

import hiraganaData from "../data/hiragana-data.json";
import type { KanaSymbol, HiraganaRow } from "../types";

import KanaCard from "./KanaCard";

const generateSymbolId = (rowIndex: number, symbolIndex: number) =>
  `${rowIndex}-${symbolIndex}`;

export default function HiraganaSelection() {
  const [selectedSymbols, setSelectedSymbols] = useState<Set<string>>(
    new Set()
  );

  const handleSymbolSelection = (rowIndex: number, symbolIndex: number) => {
    const symbolId = generateSymbolId(rowIndex, symbolIndex);
    const newSelectedSymbols = new Set(selectedSymbols);

    if (newSelectedSymbols.has(symbolId)) {
      newSelectedSymbols.delete(symbolId);
    } else {
      newSelectedSymbols.add(symbolId);
    }

    setSelectedSymbols(newSelectedSymbols);
  };

  const handleSelectRow = (rowIndex: number, symbols: KanaSymbol[]) => {
    const newSelectedSymbols = new Set(selectedSymbols);

    const allSelected = symbols.every((_, symbolIndex) =>
      newSelectedSymbols.has(generateSymbolId(rowIndex, symbolIndex))
    );

    if (allSelected) {
      symbols.forEach((_, symbolIndex) => {
        newSelectedSymbols.delete(generateSymbolId(rowIndex, symbolIndex));
      });
    } else {
      symbols.forEach((_, symbolIndex) => {
        newSelectedSymbols.add(generateSymbolId(rowIndex, symbolIndex));
      });
    }

    setSelectedSymbols(newSelectedSymbols);
  };

  const renderKanaSymbol = (
    symbol: KanaSymbol,
    symbolIndex: number,
    rowIndex: number
  ) => {
    const symbolId = generateSymbolId(rowIndex, symbolIndex);
    const isSymbolSelected = selectedSymbols.has(symbolId);

    return (
      <Grid size="grow">
        <KanaCard
          key={`symbol.kana${symbolIndex}`}
          isSelected={isSymbolSelected}
          symbol={symbol}
          onClick={() => handleSymbolSelection(rowIndex, symbolIndex)}
        ></KanaCard>
      </Grid>
    );
  };

  const renderRow = (row: HiraganaRow, rowIndex: number) => {
    const symbolsInRow = row.symbols.length;
    const selectedSymbolsInRow = Array.from(selectedSymbols).filter((id) =>
      id.startsWith(`${rowIndex}-`)
    ).length;

    return (
      <Grid size={{ xs: 12 }}>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              width="100%"
              pr={1}
              justifyContent="space-between"
            >
              <Typography variant="subtitle1">{row.name}</Typography>
              <Stack direction="row" gap={1}>
                <Chip
                  label={`Выбрано: ${selectedSymbolsInRow} / ${symbolsInRow}`}
                  variant="filled"
                />
                <Chip
                  clickable
                  variant="outlined"
                  label="Выбрать все"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectRow(rowIndex, row.symbols);
                  }}
                />
              </Stack>
            </Stack>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container gap={2}>
              {row.symbols.map((v, symbolIndex) =>
                renderKanaSymbol(v, symbolIndex, rowIndex)
              )}
            </Grid>
          </AccordionDetails>
        </Accordion>
      </Grid>
    );
  };

  return (
    <Box sx={{ maxWidth: "md", mx: "auto", p: 2 }}>
      <Grid container spacing={2}>
        {hiraganaData.map(renderRow)}
      </Grid>
    </Box>
  );
}
