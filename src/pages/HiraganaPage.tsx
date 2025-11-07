import { useNavigate } from "react-router";

import { Box, Button, Typography } from "@mui/material";
import { School } from "@mui/icons-material";

import MainLayout from "@/shared/layouts/MainLayout";
import HiraganaSelection from "@/features/HiraganaSelection";
import { useKanaStore } from "@/shared/stores/kanaStore";

export default function HiraganaPage() {
  const navigate = useNavigate();
  const kanaStore = useKanaStore();
  const selectedCount = kanaStore.getSelectedCount();

  const handleStartSession = () => {
    navigate("/study-session");
  };

  return (
    <MainLayout>
      <Typography variant="h4" mb={2}>
        Выберите символы хираганы для изучения
      </Typography>

      <HiraganaSelection />

      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Button
          variant="contained"
          size="large"
          startIcon={<School />}
          onClick={handleStartSession}
          disabled={selectedCount === 0}
          sx={{ mb: 2 }}
        >
          Учить (Всего: {selectedCount})
        </Button>
      </Box>
    </MainLayout>
  );
}
