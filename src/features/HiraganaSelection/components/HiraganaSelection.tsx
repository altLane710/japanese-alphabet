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

import { createSymbolId, useKanaStore } from "@/shared/stores/kanaStore";

import hiraganaData from "../data/hiragana-data.json";
import type { KanaSymbol, HiraganaRow } from "../types";

import KanaCard from "./KanaCard";

export default function HiraganaSelection() {
  const kanaStore = useKanaStore();

  const renderKanaSymbol = (
    symbol: KanaSymbol,
    symbolIndex: number,
    rowIndex: number
  ) => {
    const symbolId = createSymbolId(rowIndex, symbolIndex);
    const isSymbolSelected = kanaStore.isSelected(symbolId);

    return (
      <Grid size="grow">
        <KanaCard
          key={`symbol.kana${symbolIndex}`}
          isSelected={isSymbolSelected}
          symbol={symbol}
          onClick={() => kanaStore.toggleSymbol(symbolId)}
        ></KanaCard>
      </Grid>
    );
  };

  const renderRow = (row: HiraganaRow, rowIndex: number) => {
    const symbolsInRow = row.symbols.length;

    const selectedSymbolsInRow =
      kanaStore.getSelectedSymbolsByRow(rowIndex).length;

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

                    kanaStore.selectRow(
                      row.symbols.map((_, symbolIndex) =>
                        createSymbolId(rowIndex, symbolIndex)
                      )
                    );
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
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2}>
          {hiraganaData.map(renderRow)}
        </Grid>
      </Box>
    </Box>
  );
}
