'use client';

import { IconButton, Tooltip } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import DarkModeIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeIcon from '@mui/icons-material/LightModeOutlined';

/** Switches between light and dark. Starts from the device setting. */
export default function ColorModeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();

  // mode is undefined on the server and during hydration, so render a
  // same-size placeholder to avoid a layout jump or mismatch.
  if (!mode) {
    return <IconButton aria-hidden tabIndex={-1} disabled sx={{ width: 40, height: 40 }} />;
  }

  const resolved = mode === 'system' ? systemMode : mode;
  const isDark = resolved === 'dark';

  return (
    <Tooltip title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}>
      <IconButton
        onClick={() => setMode(isDark ? 'light' : 'dark')}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        sx={{ color: 'text.primary' }}
      >
        {isDark ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}   