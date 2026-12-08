import type { SvgIconComponent } from '@mui/icons-material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SettingsIcon from '@mui/icons-material/Settings';

export const DRAWER_EXPANDED = 216;
export const DRAWER_COLLAPSED = 64;
export const STORAGE_KEY = 'sidebar-collapsed';

export type NavItem = {
  title: string; // desktop sidebar + page title
  shortTitle: string; // mobile bottom tab label
  path: string;
  icon: SvgIconComponent;
  mobileTab?: boolean; // true = shown in the bottom bar, false = inside "More"
};

// Single source of truth: sidebar, header title and mobile nav all read this.
export const navigation: NavItem[] = [
  { title: 'Dashboard', shortTitle: 'Home', path: '/dashboard', icon: DashboardIcon, mobileTab: true },
  { title: 'Products', shortTitle: 'Products', path: '/products', icon: CategoryIcon, mobileTab: true },
  { title: 'Inventory', shortTitle: 'Stock', path: '/inventory', icon: Inventory2Icon, mobileTab: true },
  { title: 'Income', shortTitle: 'Income', path: '/income', icon: AccountBalanceWalletIcon, mobileTab: true },
  { title: 'Expenses', shortTitle: 'Expenses', path: '/expenses', icon: ReceiptLongIcon },
];

export const settingsItem: NavItem = {
  title: 'Settings',
  shortTitle: 'Settings',
  path: '/settings',
  icon: SettingsIcon,
};

export const mobileTabs = navigation.filter((item) => item.mobileTab);
export const moreItems = [...navigation.filter((item) => !item.mobileTab), settingsItem];

export const isActive = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`);