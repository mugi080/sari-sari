'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import ColorModeToggle from '@/components/ColorModeToggle';
import DashboardSidebar from './DashboardSidebar';
import {
  DRAWER_COLLAPSED,
  DRAWER_EXPANDED,
  STORAGE_KEY,
  isActive,
  navigation,
  settingsItem,
} from './Navigation';

import {
  AppBar,
  Avatar,
  Badge,
  Box,
  BottomNavigation,
  BottomNavigationAction,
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
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SettingsIcon from '@mui/icons-material/Settings';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import LogoutIcon from '@mui/icons-material/Logout';

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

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

  // Ctrl/Cmd + B toggles the sidebar.
  useEffect(() => {
    if (!isDesktop) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDesktop, toggleSidebar]);

  // Close the mobile sheet on route change.
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  const active = (path: string) => isActive(pathname, path);
  const currentPage = navigation.find((item) => active(item.path));

  const mobileValue =
    currentPage && currentPage.path !== '/dashboard/expenses'
      ? currentPage.path
      : 'more';

  const pageTitle =
    currentPage?.title || (active(settingsItem.path) ? 'Settings' : 'Sari-Sari Tracker');

  const handleNavigate = (path: string) => {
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
      {/* Header: nearly invisible. Same color as the page, soft blur, no border. */}
      <AppBar
        position="fixed"
        color="transparent"
        elevation={0}
        sx={{
          width: isDesktop ? `calc(100% - ${drawerWidth}px)` : '100%',
          ml: isDesktop ? `${drawerWidth}px` : 0,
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
            minHeight: { xs: '56px', md: '64px' },
            justifyContent: 'space-between',
            px: { xs: 2, sm: 3 },
          }}
        >
          <Typography
            component="h1"
            noWrap
            color="text.primary"
            sx={{ fontWeight: 600, fontSize: { xs: '1rem', sm: '1.125rem' } }}
          >
            {pageTitle}
          </Typography>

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
                  handleNavigate(settingsItem.path);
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

      {isDesktop && <DashboardSidebar collapsed={collapsed} onToggle={toggleSidebar} />}

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          minHeight: '100dvh',
          bgcolor: 'background.default',
          px: { xs: 2, sm: 2.5, md: 3 },
          pb: { xs: 'calc(88px + env(safe-area-inset-bottom))', md: 3 },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: '56px', md: '64px' } }} />
        {children}
      </Box>

      {/* Mobile bottom navigation */}
      {!isDesktop && (
        <BottomNavigation
          value={mobileValue}
          showLabels
          onChange={(_, value) => {
            if (value === 'more') {
              setMoreOpen(true);
              return;
            }
            handleNavigate(value);
          }}
          sx={{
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
          <BottomNavigationAction label="Home" value="/dashboard" icon={<DashboardIcon />} />
          <BottomNavigationAction label="Products" value="/dashboard/products" icon={<CategoryIcon />} />
          <BottomNavigationAction label="Stock" value="/dashboard/inventory" icon={<Inventory2Icon />} />
          <BottomNavigationAction label="Income" value="/dashboard/income" icon={<AccountBalanceWalletIcon />} />
          <BottomNavigationAction label="More" value="more" icon={<MoreHorizIcon />} />
        </BottomNavigation>
      )}

      {/* Mobile "More" sheet */}
      <Drawer
        anchor="bottom"
        open={moreOpen && !isDesktop}
        onClose={() => setMoreOpen(false)}
        sx={{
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
            {[
              { title: 'Expenses', path: '/dashboard/expenses', icon: ReceiptLongIcon },
              settingsItem,
            ].map((item) => {
              const Icon = item.icon;
              return (
                <ListItemButton
                  key={item.path}
                  selected={active(item.path)}
                  onClick={() => handleNavigate(item.path)}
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
                  <ListItemText primary={item.title} />
                </ListItemButton>
              );
            })}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}