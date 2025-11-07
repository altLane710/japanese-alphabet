import { useNavigate } from "react-router";

import { Container, Typography, Button, Stack, Alert } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

import { useKanaStore } from "@/shared/stores/kanaStore";
import MainLayout from "@/shared/layouts/MainLayout";

import { useStudySession } from "@/features/KanaStudySession/hooks/useStudySession";
import type { SessionActionType } from "@/features/KanaStudySession/types";
import SessionComplete from "@/features/KanaStudySession/components/SessionComplete";
import StudyCard from "@/features/KanaStudySession/components/FlashCard";

export default function StudySessionPage() {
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

  if (session.isSessionComplete && selectedCount === 0) {
    return (
      <MainLayout>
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
      </MainLayout>
    );
  }

  if (session.isSessionComplete) {
    return (
      <MainLayout>
        <SessionComplete
          totalCards={session.shuffledCards.length}
          remembered={session.userStats.remembered}
          onAction={handleAction}
        />
      </MainLayout>
    );
  }

  const currentCard = session.shuffledCards[session.currentCardIndex];

  if (!currentCard) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="info">Загрузка карточек...</Alert>
      </Container>
    );
  }

  return (
    <MainLayout>
      <Button
        variant="contained"
        startIcon={<ArrowBack />}
        onClick={() => handleAction("select-kana")}
        sx={{ position: "absolute", top: 16, right: 16 }}
      >
        Выбрать символы
      </Button>

      <Stack alignItems="center" gap={4}>
        <Typography variant="h6">
          Карточка {session.currentCardIndex + 1} из{" "}
          {session.shuffledCards.length}
        </Typography>

        <Stack>
          <StudyCard
            card={currentCard}
            isFlipped={session.isFlipped}
            onFlip={session.flipCard}
          />

          {session.isFlipped && (
            <Stack direction="row" spacing={3} justifyContent="center">
              <Button
                fullWidth
                variant="contained"
                color="error"
                size="large"
                onClick={() => session.nextCard(false)}
              >
                Не помню
              </Button>
              <Button
                fullWidth
                variant="contained"
                color="success"
                size="large"
                onClick={() => session.nextCard(true)}
              >
                Помню
              </Button>
            </Stack>
          )}
        </Stack>

        <Typography variant="h6">
          Не помню: {session.userStats.forgotten} | Помню:{" "}
          {session.userStats.remembered}
        </Typography>
      </Stack>
    </MainLayout>
  );
}
