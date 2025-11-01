import { Typography } from "@mui/material";

import MainLayout from "@/shared/layouts/MainLayout.tsx";
import KanaSelection from "@/features/KanaSelection/components/KanaSelection";

export default function HomePage() {
  return (
    <MainLayout>
      <Typography variant="h4" paddingBottom="2rem">
        Добро пожаловать в изучаем японскую азбуку!
      </Typography>
      <KanaSelection></KanaSelection>
    </MainLayout>
  );
}
