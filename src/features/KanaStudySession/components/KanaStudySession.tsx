import { useNavigate } from "react-router";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Alert,
} from "@mui/material";

import { ArrowBack } from "@mui/icons-material";

import { useKanaStore } from "@/shared/stores/kanaStore";

import { useStudySession } from "../hooks/useStudySession";
import type { SessionActionType } from "../types";

import StudyCard from "./FlashCard";
import SessionComplete from "./SessionComplete";

export default function KanaStudySession() {
  const navigate = useNavigate();
  const selectedCount = useKanaStore((state) => state.getSelectedCount());
  const session = useStudySession();

  const handleAction = (action: SessionActionType) => {
    switch (action) {
      case "restart":
        session.restartSession();
        break;
      case "select-kana":
        navigate("/hiragana");
        break;
      case "home":
        navigate("/");
        break;
    }
  };

  // Если нет выбранных символов, показываем предупреждение
  if (session.isSessionComplete && selectedCount === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning" sx={{ mb: 3 }}>
          Нет выбранных символов для изучения. Пожалуйста, выберите символы
          хираганы.
        </Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBack />}
          onClick={() => navigate("/hiragana")}
        >
          Выбрать символы
        </Button>
      </Container>
    );
  }

  // Если сессия завершена, показываем экран завершения
  if (session.isSessionComplete) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <SessionComplete
          totalCards={session.shuffledCards.length}
          remembered={session.userStats.remembered}
          onAction={handleAction}
        />
      </Container>
    );
  }

  // Основной интерфейс сессии
  const currentCard = session.shuffledCards[session.currentCardIndex];

  if (!currentCard) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="info">Загрузка карточек...</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Заголовок */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h3" gutterBottom>
          Изучение каны
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Карточка {session.currentCardIndex + 1} из{" "}
          {session.shuffledCards.length}
        </Typography>
      </Box>

      {/* Карточка */}
      <StudyCard
        card={currentCard}
        isFlipped={session.isFlipped}
        onFlip={session.flipCard}
      />

      {/* Кнопки действий */}
      {session.isFlipped && (
        <Box sx={{ textAlign: "center" }}>
          <Stack direction="row" spacing={3} justifyContent="center">
            <Button
              variant="contained"
              color="error"
              size="large"
              onClick={() => session.nextCard(false)}
              sx={{
                minWidth: "150px",
                py: 1.5,
              }}
            >
              Не помню
            </Button>
            <Button
              variant="contained"
              color="success"
              size="large"
              onClick={() => session.nextCard(true)}
              sx={{
                minWidth: "150px",
                py: 1.5,
              }}
            >
              Помню
            </Button>
          </Stack>
        </Box>
      )}

      {/* Статистика */}
      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="body2" color="text.secondary">
          Помню: {session.userStats.remembered} | Не помню:{" "}
          {session.userStats.forgotten}
        </Typography>
      </Box>
    </Container>
  );
}
