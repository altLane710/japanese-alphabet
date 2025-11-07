import type { ReactNode } from "react";
import { Box, lighten, useTheme } from "@mui/material";

export default function MainLayout({ children }: { children: ReactNode }) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        height: "max(100vh, 100%)",
        display: "flex",
        padding: 4,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: theme.palette.common.white,
        background: `linear-gradient(135deg, ${lighten(
          theme.palette.primary.main,
          0.3
        )} 0%, ${lighten(theme.palette.secondary.main, 0.3)} 100%)`,
      }}
    >
      {children}
    </Box>
  );
}
