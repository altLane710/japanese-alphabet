import { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Stack,
  Button,
  useTheme,
  useMediaQuery,
  Collapse,
  Divider,
} from "@mui/material";

import { ExpandMore, ExpandLess } from "@mui/icons-material";

import hiraganaData from "../data/hiragana-data.json";
import type { HiraganaSymbol, HiraganaRow } from "../types";

const generateSymbolId = (rowIndex: number, symbolIndex: number) =>
  `${rowIndex}-${symbolIndex}`;

export default function HiraganaSelection() {
  const [selectedSymbols, setSelectedSymbols] = useState<Set<string>>(
    new Set()
  );
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const [collapsedRows, setCollapsedRows] = useState<Set<number>>(new Set());
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const toggleRowSelection = (rowIndex: number, symbols: HiraganaSymbol[]) => {
    const newSelectedRows = new Set(selectedRows);
    const newSelectedSymbols = new Set(selectedSymbols);
    const symbolIds = symbols.map((_, symbolIndex) =>
      generateSymbolId(rowIndex, symbolIndex)
    );

    if (newSelectedRows.has(rowIndex)) {
      newSelectedRows.delete(rowIndex);
      symbolIds.forEach((id) => newSelectedSymbols.delete(id));
    } else {
      newSelectedRows.add(rowIndex);
      symbolIds.forEach((id) => newSelectedSymbols.add(id));
    }

    setSelectedRows(newSelectedRows);
    setSelectedSymbols(newSelectedSymbols);
  };

  const toggleSymbolSelection = (rowIndex: number, symbolIndex: number) => {
    const symbolId = generateSymbolId(rowIndex, symbolIndex);
    const newSelectedSymbols = new Set(selectedSymbols);

    if (newSelectedSymbols.has(symbolId)) {
      newSelectedSymbols.delete(symbolId);

      const row = hiraganaData.rows[rowIndex];
      const remainingSelected = row.symbols.some(
        (_, index) =>
          generateSymbolId(rowIndex, index) !== symbolId &&
          newSelectedSymbols.has(generateSymbolId(rowIndex, index))
      );
      if (!remainingSelected) {
        selectedRows.delete(rowIndex);
      }
    } else {
      newSelectedSymbols.add(symbolId);

      const row = hiraganaData.rows[rowIndex];
      const allSelected = row.symbols.every((_, index) =>
        newSelectedSymbols.has(generateSymbolId(rowIndex, index))
      );
      if (allSelected) {
        selectedRows.add(rowIndex);
      }
    }

    setSelectedSymbols(newSelectedSymbols);
  };

  const toggleRowCollapse = (rowIndex: number) => {
    const newCollapsedRows = new Set(collapsedRows);
    if (newCollapsedRows.has(rowIndex)) {
      newCollapsedRows.delete(rowIndex);
    } else {
      newCollapsedRows.add(rowIndex);
    }
    setCollapsedRows(newCollapsedRows);
  };

  const clearSelection = () => {
    setSelectedSymbols(new Set());
    setSelectedRows(new Set());
  };

  return (
    <Box sx={{ maxWidth: "md", mx: "auto", p: 2 }}>
      <Box
        sx={{
          mb: 3,

          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Paper elevation={3} sx={{ p: 2, width: "100%" }}>
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{
              padding: theme.spacing(2, 0),
              width: "100%",
              borderRadius: 1,
            }}
          >
            <Chip
              label={`Выбрано: ${selectedSymbols.size}`}
              color="secondary"
              variant={selectedSymbols.size > 0 ? "filled" : "outlined"}
            />
            {selectedSymbols.size > 0 && (
              <Button variant="outlined" onClick={clearSelection}>
                Очистить выбор
              </Button>
            )}
          </Stack>

          <Grid container spacing={2}>
            {hiraganaData.rows.map((row: HiraganaRow, rowIndex: number) => {
              const isRowSelected = selectedRows.has(rowIndex);
              const isCollapsed = collapsedRows.has(rowIndex);

              return (
                <Grid size={{ xs: 12 }} key={rowIndex}>
                  <Paper
                    elevation={isRowSelected ? 8 : 2}
                    sx={{
                      border: isRowSelected
                        ? `2px solid ${theme.palette.primary.main}`
                        : "2px solid transparent",
                      transition: "all 0.3s ease",
                      overflow: "hidden",
                    }}
                  >
                    <CardActionArea
                      onClick={() => toggleRowCollapse(rowIndex)}
                      sx={{
                        backgroundColor: isRowSelected
                          ? theme.palette.primary.light + "20"
                          : "transparent",
                      }}
                    >
                      <CardContent sx={{ py: 1.5 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                            }}
                          >
                            <Typography variant="h6" component="h3">
                              {row.name}
                            </Typography>
                            {isRowSelected && (
                              <Chip
                                label="Выбрано"
                                color="primary"
                                size="small"
                                variant="filled"
                              />
                            )}
                          </Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                            }}
                          >
                            <Button
                              variant={isRowSelected ? "contained" : "outlined"}
                              size="small"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleRowSelection(rowIndex, row.symbols);
                              }}
                            >
                              {isRowSelected ? "Снять выбор" : "Выбрать все"}
                            </Button>
                            {isCollapsed ? <ExpandMore /> : <ExpandLess />}
                          </Box>
                        </Box>
                      </CardContent>
                    </CardActionArea>

                    <Collapse in={!isCollapsed}>
                      <Divider />
                      <Box sx={{ p: 2 }}>
                        <Box
                          sx={{
                            display: "grid",
                            gridTemplateColumns:
                              "repeat(auto-fit, minmax(80px, 1fr))",
                            gap: 1,
                          }}
                        >
                          {row.symbols.map((symbol, symbolIndex) => {
                            const symbolId = generateSymbolId(
                              rowIndex,
                              symbolIndex
                            );
                            const isSymbolSelected =
                              selectedSymbols.has(symbolId);

                            return (
                              <Box key={symbolIndex}>
                                <Card
                                  elevation={isSymbolSelected ? 6 : 1}
                                  sx={{
                                    border: isSymbolSelected
                                      ? `2px solid ${theme.palette.secondary.main}`
                                      : "1px solid",
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                      elevation: 4,
                                      transform: "translateY(-2px)",
                                    },
                                  }}
                                >
                                  <CardActionArea
                                    onClick={() =>
                                      toggleSymbolSelection(
                                        rowIndex,
                                        symbolIndex
                                      )
                                    }
                                    sx={{
                                      py: 2,
                                      backgroundColor: isSymbolSelected
                                        ? theme.palette.secondary.light + "20"
                                        : "transparent",
                                    }}
                                  >
                                    <CardContent
                                      sx={{ textAlign: "center", py: 1 }}
                                    >
                                      <Typography
                                        variant="h3"
                                        component="div"
                                        sx={{
                                          mb: 1,
                                          fontSize: isMobile ? "2rem" : "3rem",
                                          color: isSymbolSelected
                                            ? theme.palette.secondary.dark
                                            : theme.palette.text.primary,
                                        }}
                                      >
                                        {symbol.hiragana}
                                      </Typography>
                                      <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{
                                          fontSize: isMobile
                                            ? "0.8rem"
                                            : "0.9rem",
                                        }}
                                      >
                                        {symbol.romaji}
                                      </Typography>
                                      <Typography
                                        variant="caption"
                                        color="text.secondary"
                                        sx={{
                                          fontSize: isMobile
                                            ? "0.7rem"
                                            : "0.8rem",
                                        }}
                                      >
                                        {symbol.translation}
                                      </Typography>
                                    </CardContent>
                                  </CardActionArea>
                                </Card>
                              </Box>
                            );
                          })}
                        </Box>
                      </Box>
                    </Collapse>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Paper>
      </Box>
    </Box>
  );
}
