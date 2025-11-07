import {
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  LinearProgress,
} from "@mui/material";

import { RestartAlt, Home, List } from "@mui/icons-material";

import type { SessionActionType } from "../types";

interface SessionCompleteProps {
  totalCards: number;
  remembered: number;
  onAction: (action: SessionActionType) => void;
}

export default function SessionComplete({
  totalCards,
  remembered,
  onAction,
}: SessionCompleteProps) {
  const successRate =
    totalCards > 0 ? Math.round((remembered / totalCards) * 100) : 0;

  const getPerformanceMessage = (rate: number): string => {
    if (rate >= 90) return "Отлично! Превосходный результат!";
    if (rate >= 75) return "Хорошо! Отличная работа!";
    if (rate >= 50) return "Неплохо! Есть куда расти!";
    return "Попробуйте еще раз!";
  };

  const getPerformanceColor = (
    rate: number
  ): "success" | "warning" | "error" => {
    if (rate >= 75) return "success";
    if (rate >= 50) return "warning";
    return "error";
  };

  return (
    <Box
      sx={{
        maxWidth: "500px",
        mx: "auto",
        mt: 4,
        p: 3,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          textAlign: "center",
          borderRadius: 3,
        }}
      >
        <Typography variant="h3" gutterBottom sx={{ mb: 3 }}>
          Сессия завершена!
        </Typography>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" gutterBottom>
            Ваши результаты
          </Typography>

          <Stack spacing={2} sx={{ mb: 3 }}>
            <Box>
              <Typography variant="body1" sx={{ mb: 1 }}>
                Правильно: {remembered} / {totalCards}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={successRate}
                color={getPerformanceColor(successRate)}
                sx={{ height: 10, borderRadius: 5 }}
              />
              <Typography
                variant="body2"
                sx={{ mt: 1, color: "text.secondary" }}
              >
                {successRate}% правильных ответов
              </Typography>
            </Box>

            <Typography
              variant="h6"
              color={getPerformanceColor(successRate)}
              sx={{ fontWeight: "bold" }}
            >
              {getPerformanceMessage(successRate)}
            </Typography>
          </Stack>
        </Box>

        <Stack spacing={2}>
          <Button
            variant="contained"
            size="large"
            startIcon={<RestartAlt />}
            onClick={() => onAction("restart")}
            sx={{ py: 1.5 }}
          >
            Начать заново
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<List />}
            onClick={() => onAction("select-kana")}
            sx={{ py: 1.5 }}
          >
            Выбрать хирагану
          </Button>

          <Button
            variant="outlined"
            size="large"
            startIcon={<Home />}
            onClick={() => onAction("home")}
            sx={{ py: 1.5 }}
          >
            На главную
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
