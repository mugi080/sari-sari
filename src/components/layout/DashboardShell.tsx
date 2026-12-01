'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import StoreLogo from '@/components/StoreLogo';

import {
  AppBar,
  Avatar,
  Badge,
  Box,
  BottomNavigation,
  BottomNavigationAction,
  ButtonBase,
  Divider,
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

const DRAWER_EXPANDED = 216;
const DRAWER_COLLAPSED = 64;
const STORAGE_KEY = 'sidebar-collapsed';

const navigation = [
  { title: 'Dashboard', path: '/dashboard', icon: DashboardIcon },
  { title: 'Products', path: '/dashboard/products', icon: CategoryIcon },
  { title: 'Inventory', path: '/dashboard/inventory', icon: Inventory2Icon },
  { title: 'Income', path: '/dashboard/income', icon: AccountBalanceWalletIcon },
  { title: 'Expenses', path: '/dashboard/expenses', icon: ReceiptLongIcon },
];

const settingsItem = {
  title: 'Settings',
  path: '/dashboard/settings',
  icon: SettingsIcon,
};

type DashboardShellProps = {
  children: React.ReactNode;
};

export default function DashboardShell({ children }: DashboardShellProps) {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  const [moreOpen, setMoreOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

  // Restore the saved sidebar state (client only, so no hydration mismatch).
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(STORAGE_KEY) === '1');
    } catch {
      /* storage unavailable, keep default */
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

  // Keyboard shortcut: Ctrl/Cmd + B toggles the sidebar.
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

  // Close the mobile sheet when the route changes.
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  const isActive = (path: string) =>
    pathname === path ||
    (path !== '/dashboard' && pathname.startsWith(`${path}/`));

  const currentPage = navigation.find((item) => isActive(item.path));

  const mobileValue =
    currentPage && currentPage.path !== '/dashboard/expenses'
      ? currentPage.path
      : 'more';

  const pageTitle =
    currentPage?.title ||
    (isActive(settingsItem.path) ? 'Settings' : 'Sari-Sari Tracker');

  const handleNavigate = (path: string) => {
    setMoreOpen(false);
    router.push(path);
  };

  const drawerWidth = collapsed ? DRAWER_COLLAPSED : DRAWER_EXPANDED;

  const widthTransition = theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.shorter,
  });

  // One nav row, used for both the main menu and settings.
  const renderNavItem = (item: (typeof navigation)[number]) => {
    const Icon = item.icon;
    const active = isActive(item.path);

    return (
      <Tooltip
        key={item.path}
        title={collapsed ? item.title : ''}
        placement="right"
        arrow
      >
        <ListItemButton
          component={Link}
          href={item.path}
          selected={active}
          aria-current={active ? 'page' : undefined}
          aria-label={collapsed ? item.title : undefined}
          sx={{
            minHeight: 44,
            borderRadius: 2,
            mb: 0.5,
            px: collapsed ? 0 : 1.25,
            justifyContent: collapsed ? 'center' : 'flex-start',
            color: 'common.black',
            transition: theme.transitions.create(['background-color', 'padding']),

            '&.Mui-selected': {
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              '&:hover': { bgcolor: 'primary.dark' },
              '& .MuiListItemIcon-root': { color: 'inherit' },
            },

            '&.Mui-focusVisible': {
              outline: '2px solid',
              outlineColor: 'primary.main',
              outlineOffset: 2,
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: collapsed ? 0 : 1.25,
              justifyContent: 'center',
              color: active ? 'inherit' : 'common.black',
              transition: theme.transitions.create('margin'),
            }}
          >
            <Icon fontSize="small" />
          </ListItemIcon>

          {!collapsed && (
            <ListItemText
              primary={item.title}
              slotProps={{
                primary: {
                  noWrap: true,
                  sx: {
                    fontSize: '0.875rem',
                    fontWeight: active ? 600 : 500,
                  },
                },
              }}
            />
          )}
        </ListItemButton>
      </Tooltip>
    );
  };

  const sidebarContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      {/* Brand: the logo toggles the sidebar */}
      <Toolbar
        sx={{
          minHeight: '72px !important',
          px: collapsed ? 0 : 2.5,
          gap: 1.25,
          justifyContent: collapsed ? 'center' : 'flex-start',
        }}
      >
        <Tooltip
          title={collapsed ? 'Open sidebar' : 'Close sidebar'}
          placement="right"
          arrow
        >
          <ButtonBase
            onClick={toggleSidebar}
            aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'}
            aria-expanded={!collapsed}
            sx={{
              width: 38,
              height: 38,
              flexShrink: 0,
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: 2,
              transition: theme.transitions.create(['background-color', 'transform']),
              '&:hover': { bgcolor: 'primary.dark' },
              '&:active': { transform: 'scale(0.94)' },
              '&.Mui-focusVisible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: 2,
              },
            }}
          >
            <StoreLogo size={38} />
          </ButtonBase>
        </Tooltip>

        {!collapsed && (
          <Typography
            variant="h6"
            noWrap
            sx={{ fontWeight: 700, fontSize: '1.1rem' }}
          >
            analyn store
          </Typography>
        )}
      </Toolbar>

      <Divider />

      {/* Main navigation */}
      <Box component="nav" aria-label="Main" sx={{ px: collapsed ? 1 : 1.5, py: 1.5 }}>
        {!collapsed && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontWeight: 700, px: 1, letterSpacing: 0.7 }}
          >
            MAIN MENU
          </Typography>
        )}

        <List sx={{ mt: collapsed ? 0 : 1 }}>
          {navigation.map(renderNavItem)}
        </List>
      </Box>

      <Divider />

      {/* Preferences */}
      <Box sx={{ px: collapsed ? 1 : 1.5, py: 1.5 }}>
        {!collapsed && (
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontWeight: 700, px: 1, letterSpacing: 0.7 }}
          >
            PREFERENCES
          </Typography>
        )}

        <List sx={{ mt: collapsed ? 0 : 1 }}>{renderNavItem(settingsItem)}</List>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      {/* Header */}
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          width: isDesktop ? `calc(100% - ${drawerWidth}px)` : '100%',
          ml: isDesktop ? `${drawerWidth}px` : 0,
          transition: widthTransition,
          zIndex: theme.zIndex.drawer + 1,
          borderBottom: 1,
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: '60px', md: '72px' },
            justifyContent: 'space-between',
            px: { xs: 2, sm: 3 },
          }}
        >
          {/* Page title */}
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h6"
              color="text.primary"
              noWrap
              component="h1"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '1rem', sm: '1.125rem' },
              }}
            >
              {pageTitle}
            </Typography>
          </Box>

          {/* Header actions */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.5, sm: 1 },
            }}
          >
            <Tooltip title="Notifications">
              <IconButton
                size="medium"
                aria-label="Notifications"
                sx={{ color: 'common.black' }}
              >
                <Badge color="primary" variant="dot" overlap="circular">
                  <NotificationsNoneIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {isDesktop && (
              <Typography variant="body2" color="text.secondary">
                Store Admin
              </Typography>
            )}

            <IconButton
              onClick={(e) => setUserMenuAnchor(e.currentTarget)}
              aria-label="Account menu"
              aria-haspopup="menu"
              sx={{ p: 0.5 }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: 'primary.main',
                  color: 'common.white',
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
                  handleNavigate('/dashboard/settings');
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

      {/* Desktop sidebar */}
      {isDesktop && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            whiteSpace: 'nowrap',
            transition: widthTransition,

            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              borderRight: 1,
              borderColor: 'divider',
              overflowX: 'hidden',
              transition: widthTransition,
            },
          }}
        >
          {sidebarContent}
        </Drawer>
      )}

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          minHeight: '100dvh',
          bgcolor: 'background.default',
          px: { xs: 2, sm: 2.5, md: 3 },
          pt: 0,
          pb: {
            xs: 'calc(88px + env(safe-area-inset-bottom))',
            md: 3,
          },
        }}
      >
        <Toolbar sx={{ minHeight: { xs: '60px', md: '72px' } }} />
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
              color: 'common.black',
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
          {/* Grab handle */}
          <Box
            sx={{
              width: 40,
              height: 4,
              borderRadius: 2,
              bgcolor: 'divider',
              mx: 'auto',
              mb: 2,
            }}
          />

          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            More options
          </Typography>

          <List>
            {[
              { title: 'Expenses', path: '/dashboard/expenses', icon: ReceiptLongIcon },
              settingsItem,
            ].map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <ListItemButton
                  key={item.path}
                  selected={active}
                  onClick={() => handleNavigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    minHeight: 52,
                    mb: 0.5,
                    color: 'common.black',
                    '& .MuiListItemIcon-root': { color: 'common.black' },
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