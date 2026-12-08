'use client';

import Link from 'next/link';
import StoreLogo from '@/components/StoreLogo';

import {
  Box,
  ButtonBase,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

import {
  DRAWER_COLLAPSED,
  DRAWER_EXPANDED,
  NavItem,
  navigation,
  settingsItem,
} from './Navigation';

type DashboardSidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export default function DashboardSidebar({
  collapsed,
  onToggle,
}: DashboardSidebarProps) {
  const theme = useTheme();

  const drawerWidth = collapsed ? DRAWER_COLLAPSED : DRAWER_EXPANDED;

  const widthTransition = theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.shorter,
  });

  const renderNavItem = (item: NavItem) => {
    const Icon = item.icon;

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
          aria-label={collapsed ? item.title : undefined}
          sx={{
            minHeight: 44,
            borderRadius: 2,
            mb: 0.5,
            px: collapsed ? 0 : 1.25,
            justifyContent: collapsed ? 'center' : 'flex-start',
            color: 'text.primary',
            transition: theme.transitions.create(['background-color', 'padding']),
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
              color: 'text.primary',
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
                  sx: { fontSize: '0.875rem', fontWeight: 500 },
                },
              }}
            />
          )}
        </ListItemButton>
      </Tooltip>
    );
  };

  const sectionLabel = (label: string) =>
    !collapsed && (
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontWeight: 700, px: 1, letterSpacing: 0.7 }}
      >
        {label}
      </Typography>
    );

  return (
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
            minHeight: '64px !important',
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
              onClick={onToggle}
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
            <Typography variant="h6" noWrap sx={{ fontWeight: 700, fontSize: '1.1rem' }}>
              analyn store
            </Typography>
          )}
        </Toolbar>

        <Divider />

        <Box component="nav" aria-label="Main" sx={{ px: collapsed ? 1 : 1.5, py: 1.5 }}>
          {sectionLabel('MAIN MENU')}
          <List sx={{ mt: collapsed ? 0 : 1 }}>{navigation.map(renderNavItem)}</List>
        </Box>

        <Divider />

        <Box sx={{ px: collapsed ? 1 : 1.5, py: 1.5 }}>
          {sectionLabel('PREFERENCES')}
          <List sx={{ mt: collapsed ? 0 : 1 }}>{renderNavItem(settingsItem)}</List>
        </Box>
      </Box>
    </Drawer>
  );
}