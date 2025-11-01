import { useNavigate } from "react-router";

import {
  Card,
  CardActionArea,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";

export default function KanaSelection() {
  const navigate = useNavigate();

  return (
    <>
      <Stack spacing={2} alignItems="center">
        <Typography variant="h5">Выберите тип символов для изучения</Typography>
        <Card
          sx={{ maxWidth: 250, width: "100%", cursor: "pointer" }}
          onClick={() => navigate("/hiragana")}
        >
          <CardActionArea>
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6">ひらがな</Typography>
              <Typography>Хирагана</Typography>
            </CardContent>
          </CardActionArea>
        </Card>
        <Card sx={{ maxWidth: 250, width: "100%" }}>
          <CardActionArea>
            <CardContent sx={{ textAlign: "center" }}>
              <Typography variant="h6">カタカナ</Typography>
              <Typography>Катакана</Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Stack>

      {/* Диалог для выбора хираганы */}
      {/* <Dialog
        open={hiraganaDialogOpen}
        onClose={() => setHiraganaDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Выбор символов хираганы</DialogTitle>
        <DialogContent>
          <HiraganaSelection />
        </DialogContent>
      </Dialog> */}
    </>
  );
}
