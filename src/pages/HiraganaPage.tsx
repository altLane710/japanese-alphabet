import HiraganaSelection from "@/features/HiraganaSelection";
import MainLayout from "@/shared/layouts/MainLayout";
import { Typography } from "@mui/material";

export default function HiraganaPage() {
  return (
    <MainLayout>
      <Typography variant="h4">
        Выберите символы хираганы для изучения
      </Typography>
      <HiraganaSelection />
    </MainLayout>
  );
}
