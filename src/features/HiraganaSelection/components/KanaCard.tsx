import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import type { KanaSymbol } from "../types";

interface SymbolCardProps {
  symbol: KanaSymbol;
  isSelected: boolean;
  onClick: () => void;
}

export default function KanaCard({
  symbol,
  isSelected,
  onClick,
}: SymbolCardProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Card
      elevation={isSelected ? 6 : 1}
      sx={{
        border: isSelected
          ? `2px solid ${theme.palette.secondary.main}`
          : "1px solid",
        transition: "all 0.2s ease",
        "&:hover": {
          transform: "translateY(-4px)",
        },
      }}
    >
      <CardActionArea
        onClick={onClick}
        sx={{
          py: 2,
          backgroundColor: isSelected
            ? theme.palette.secondary.light + "20"
            : "transparent",
        }}
      >
        <CardContent sx={{ textAlign: "center", py: 1 }}>
          <Typography
            variant="h3"
            component="div"
            sx={{
              mb: 1,
              fontSize: isMobile ? "2rem" : "3rem",
              color: isSelected
                ? theme.palette.secondary.dark
                : theme.palette.text.primary,
            }}
          >
            {symbol.kana}
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontSize: isMobile ? "0.8rem" : "0.9rem",
            }}
          >
            {symbol.romaji}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              fontSize: isMobile ? "0.7rem" : "0.8rem",
            }}
          >
            {symbol.translation}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
