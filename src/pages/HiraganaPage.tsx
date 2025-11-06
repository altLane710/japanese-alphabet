import { Typography } from "@mui/material";

import MainLayout from "@/shared/layouts/MainLayout";
import HiraganaSelection from "@/features/HiraganaSelection";
import { useKanaStore } from "@/shared/stores/kanaStore";

export default function HiraganaPage() {
  const kanaStore = useKanaStore();

  return (
    <MainLayout>
      <Typography variant="h4">
        Выберите символы хираганы для изучения ({kanaStore.getSelectedCount()})
      </Typography>
      <HiraganaSelection />
    </MainLayout>
  );
}
