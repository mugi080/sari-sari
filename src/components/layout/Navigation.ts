import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SettingsIcon from '@mui/icons-material/Settings';

export const DRAWER_EXPANDED = 216;
export const DRAWER_COLLAPSED = 64;
export const STORAGE_KEY = 'sidebar-collapsed';

export const navigation = [
  { title: 'Dashboard', path: '/dashboard', icon: DashboardIcon },
  { title: 'Products', path: '/products', icon: CategoryIcon },
  { title: 'Inventory', path: '/inventory', icon: Inventory2Icon },
  { title: 'Income', path: '/income', icon: AccountBalanceWalletIcon },
  { title: 'Expenses', path: '/expenses', icon: ReceiptLongIcon },
];

export const settingsItem = {
  title: 'Settings',
  path: '/settings',
  icon: SettingsIcon,
};

export type NavItem = (typeof navigation)[number];

export const isActive = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`);