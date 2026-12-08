'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import StoreLogo from '@/components/StoreLogo';
import ColorModeToggle from '@/components/ColorModeToggle';
import DashboardSidebar from './DashboardSidebar';
import {
  DRAWER_COLLAPSED,
  DRAWER_EXPANDED,
  STORAGE_KEY,
  isActive,
  mobileTabs,
  moreItems,
  navigation,
  settingsItem,
} from './Navigation';

import {
  AppBar,
  Avatar,
  Badge,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';

const HEADER_HEIGHT = { xs: 56, md: 64 };

/**
 * Layout shell for every page under (store)/.
 *
 *  Desktop (md+): collapsible sidebar on the left, slim header, roomy content.
 *  Mobile  (<md): logo header on top, bottom tab bar, "More" sheet.
 *
 * The two layouts are switched with CSS breakpoints (not JS), so the wrong
 * one never flashes on first load. Only `children` changes between routes.
 */
export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const [moreOpen, setMoreOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

  // Restore saved sidebar state (client only, avoids hydration mismatch).
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === '1');
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleSidebar = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // Ctrl/Cmd + B toggles the sidebar (desktop).
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleSidebar]);

  // Close the mobile sheet on route change.
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  const currentPage = [...navigation, settingsItem].find((item) =>
    isActive(pathname, item.path),
  );
  const pageTitle = currentPage?.title ?? 'Sari-Sari Tracker';

  // Highlight a bottom tab, or "More" when on Expenses / Settings.
  const mobileValue = mobileTabs.find((tab) => isActive(pathname, tab.path))?.path ?? 'more';

  const go = (path: string) => {
    setMoreOpen(false);
    router.push(path);
  };

  const drawerWidth = collapsed ? DRAWER_COLLAPSED : DRAWER_EXPANDED;

  const widthTransition = theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.shorter,
  });

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      {/* ───────── Header (nearly invisible) ───────── */}
      <AppBar
        position="fixed"
        color="transparent"
        elevation={0}
        sx={{
          width: { xs: '100%', md: `calc(100% - ${drawerWidth}px)` },
          ml: { xs: 0, md: `${drawerWidth}px` },
          transition: widthTransition,
          zIndex: theme.zIndex.drawer + 1,
          border: 'none',
          boxShadow: 'none',
          backgroundImage: 'none',
          bgcolor: `rgba(${theme.vars!.palette.background.defaultChannel} / 0.7)`,
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      >
        <Toolbar
          sx={{
            minHeight: HEADER_HEIGHT,
            justifyContent: 'space-between',
            gap: 1,
            px: { xs: 2, md: 3 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
            {/* Mobile only: brand mark (desktop has it in the sidebar) */}
            <Box
              sx={{
                display: { xs: 'grid', md: 'none' },
                placeItems: 'center',
                width: 32,
                height: 32,
                flexShrink: 0,
                borderRadius: 2,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
              }}
            >
              <StoreLogo size={32} />
            </Box>

            <Typography
              component="h1"
              noWrap
              color="text.primary"
              sx={{ fontWeight: 600, fontSize: { xs: '1rem', md: '1.25rem' } }}
            >
              {pageTitle}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <ColorModeToggle />

            <Tooltip title="Notifications">
              <IconButton
                aria-label="Notifications"
                sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
              >
                <Badge color="primary" variant="dot" overlap="circular">
                  <NotificationsNoneIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            <IconButton
              onClick={(e) => setUserMenuAnchor(e.currentTarget)}
              aria-label="Account menu"
              aria-haspopup="menu"
              sx={{ p: 0.5 }}
            >
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                A
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={userMenuAnchor}
              open={Boolean(userMenuAnchor)}
              onClose={() => setUserMenuAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem
                onClick={() => {
                  setUserMenuAnchor(null);
                  go(settingsItem.path);
                }}
              >
                <ListItemIcon>
                  <SettingsIcon fontSize="small" />
                </ListItemIcon>
                Settings
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setUserMenuAnchor(null);
                  // TODO: connect your sign-out logic here
                }}
              >
                <ListItemIcon>
                  <LogoutIcon fontSize="small" />
                </ListItemIcon>
                Sign out
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* ───────── Desktop sidebar (hidden below md) ───────── */}
      <Box sx={{ display: { xs: 'none', md: 'block' }, flexShrink: 0 }}>
        <DashboardSidebar collapsed={collapsed} onToggle={toggleSidebar} />
      </Box>

      {/* ───────── Page content: the only part that changes per route ───────── */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          minHeight: '100dvh',
          bgcolor: 'background.default',
          px: { xs: 2, sm: 3, md: 4 },
          pb: { xs: 'calc(88px + env(safe-area-inset-bottom))', md: 4 },
        }}
      >
        <Toolbar sx={{ minHeight: HEADER_HEIGHT }} />
        <Box sx={{ width: '100%', maxWidth: 1280, mx: 'auto', pt: { xs: 1, md: 2 } }}>
          {children}
        </Box>
      </Box>

      {/* ───────── Mobile bottom tabs (hidden from md up) ───────── */}
      <BottomNavigation
        value={mobileValue}
        showLabels
        onChange={(_, value) => (value === 'more' ? setMoreOpen(true) : go(value))}
        sx={{
          display: { xs: 'flex', md: 'none' },
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: theme.zIndex.appBar,
          height: 'calc(64px + env(safe-area-inset-bottom))',
          pb: 'env(safe-area-inset-bottom)',
          bgcolor: 'background.paper',
          borderTop: 1,
          borderColor: 'divider',
          '& .MuiBottomNavigationAction-root': {
            minWidth: 0,
            maxWidth: 'none',
            px: 0.5,
            py: 1,
            color: 'text.secondary',
          },
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.68rem',
            fontWeight: 500,
            '&.Mui-selected': { fontSize: '0.72rem', fontWeight: 700 },
          },
          '& .Mui-selected': { color: 'primary.main' },
        }}
      >
        {mobileTabs.map(({ shortTitle, path, icon: Icon }) => (
          <BottomNavigationAction key={path} label={shortTitle} value={path} icon={<Icon />} />
        ))}
        <BottomNavigationAction label="More" value="more" icon={<MoreHorizIcon />} />
      </BottomNavigation>

      {/* ───────── Mobile "More" sheet ───────── */}
      <Drawer
        anchor="bottom"
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        sx={{
          display: { md: 'none' },
          '& .MuiDrawer-paper': {
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            pb: 'calc(16px + env(safe-area-inset-bottom))',
          },
        }}
      >
        <Box sx={{ px: 2, pt: 1.5 }}>
          <Box sx={{ width: 40, height: 4, borderRadius: 2, bgcolor: 'divider', mx: 'auto', mb: 2 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            More options
          </Typography>

          <List>
            {moreItems.map(({ title, path, icon: Icon }) => (
              <ListItemButton
                key={path}
                selected={isActive(pathname, path)}
                onClick={() => go(path)}
                sx={{
                  borderRadius: 2,
                  minHeight: 52,
                  mb: 0.5,
                  color: 'text.primary',
                  '& .MuiListItemIcon-root': { color: 'text.primary' },
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    '&:hover': { bgcolor: 'primary.dark' },
                    '& .MuiListItemIcon-root': { color: 'inherit' },
                  },
                }}
              >
                <ListItemIcon>
                  <Icon />
                </ListItemIcon>
                <ListItemText primary={title} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}