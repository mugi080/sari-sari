'use client';

import { Box } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import StoreIcon from '@mui/icons-material/Store';

type StoreLogoProps = {
  /** Icon size in px. */
  size?: number;
  /**
   * Color of the letter. It should match whatever sits behind the logo,
   * because the A is "cut out" of the store's body. Accepts any theme token.
   */
  letterColor?: string;
  sx?: SxProps<Theme>;
};

/**
 * Store logo with an "A" in the middle.
 *
 * The icon uses currentColor, so it takes the text color of its parent.
 * The letter uses a theme token, so both follow the theme when dark mode is added.
 */
export default function StoreLogo({
  size = 30,
  letterColor = 'primary.main',
  sx,
}: StoreLogoProps) {
  return (
    <Box
      aria-hidden
      sx={[
        {
          position: 'relative',
          width: size,
          height: size,
          display: 'inline-grid',
          placeItems: 'center',
          color: 'inherit',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <StoreIcon sx={{ fontSize: size, color: 'inherit' }} />

      <Box
        component="span"
        sx={{
          position: 'absolute',
          top: '43%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: size * 0.32,
          fontWeight: 800,
          lineHeight: 1,
          color: letterColor,
          userSelect: 'none',
        }}
      >
        
      </Box>
    </Box>
  );
}