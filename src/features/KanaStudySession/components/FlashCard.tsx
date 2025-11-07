import { Box, Typography, Paper } from "@mui/material";

import type { StudyCardData } from "../types";

import "./StudyCard.css";

type StudyCardProps = {
  card: StudyCardData;
  isFlipped: boolean;
  onFlip: () => void;
};

export default function StudyCard({ card, isFlipped, onFlip }: StudyCardProps) {
  return (
    <Box
      sx={{
        perspective: "1000px",
        width: "300px",
        height: "400px",
        mx: "auto",
        mb: 3,
      }}
    >
      <Box
        className={`study-card ${isFlipped ? "flipped" : ""}`}
        onClick={onFlip}
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          cursor: "pointer",
          transition: "transform 0.6s",
        }}
      >
        <Paper
          elevation={3}
          className="study-card-front"
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "primary.main",
            color: "primary.contrastText",
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontSize: "4rem",
              fontWeight: "bold",
              mb: 1,
            }}
          >
            {card.kana}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              opacity: 0.8,
            }}
          >
            Нажмите чтобы увидеть перевод
          </Typography>
        </Paper>

        <Paper
          elevation={3}
          className="study-card-back"
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "secondary.main",
            color: "secondary.contrastText",
            borderRadius: 2,
            p: 2,
            textAlign: "center",
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontSize: "2.5rem",
              fontWeight: "bold",
              mb: 1,
            }}
          >
            {card.romaji}
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontSize: "1.5rem",
              mb: 2,
            }}
          >
            {card.translation}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              opacity: 0.8,
            }}
          >
            Нажмите чтобы перевернуть
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
