import Image from "next/image";
import styles from "./page.module.css";

import { Box, Button, Typography } from '@mui/material';

export default function Home() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Sari-Sari Tracker
      </Typography>

      <Typography sx={{ mt: 1 }}>
        Your application is now configured with Material UI.
      </Typography>
    </Box>
  );
}