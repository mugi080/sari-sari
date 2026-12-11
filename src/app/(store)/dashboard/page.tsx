'use client';

import Link from 'next/link';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';

import CategoryIcon from '@mui/icons-material/Category';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AddIcon from '@mui/icons-material/Add';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

/* ───────── Sample data: replace with real data later ───────── */

const summary = [
  { title: 'Total Products', value: '128', note: '+4 this week', icon: CategoryIcon },
  { title: 'Total Inventory', value: '₱42,380.00', note: 'Stock value', icon: Inventory2Icon },
  { title: "Today's Income", value: '₱3,215.00', note: '+12% vs yesterday', icon: AccountBalanceWalletIcon },
  { title: "Today's Expenses", value: '₱850.00', note: '-5% vs yesterday', icon: ReceiptLongIcon },
];

const week = [
  { day: 'Mon', income: 2400, expense: 900 },
  { day: 'Tue', income: 1800, expense: 600 },
  { day: 'Wed', income: 3100, expense: 1200 },
  { day: 'Thu', income: 2700, expense: 750 },
  { day: 'Fri', income: 3900, expense: 1100 },
  { day: 'Sat', income: 4500, expense: 1400 },
  { day: 'Sun', income: 3215, expense: 850 },
];

const lowStock = [
  { name: 'Lucky Me Pancit Canton', left: 3, level: 15 },
  { name: 'Coke Mismo 200ml', left: 5, level: 25 },
  { name: 'Safeguard Bar Soap', left: 2, level: 10 },
  { name: 'Bear Brand Sachet', left: 6, level: 30 },
];

const transactions = [
  { label: 'Sales: morning', time: 'Today, 9:15 AM', amount: 1250, type: 'income' },
  { label: 'Restock: Coke case', time: 'Today, 8:40 AM', amount: 650, type: 'expense' },
  { label: 'Sales: afternoon', time: 'Yesterday, 4:30 PM', amount: 1965, type: 'income' },
  { label: 'Electricity bill', time: 'Yesterday, 11:00 AM', amount: 200, type: 'expense' },
];

const peso = (n: number) =>
  `₱${n.toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

const maxValue = Math.max(...week.flatMap((d) => [d.income, d.expense]));

const cardSx = { height: '100%', borderRadius: 3 };

export default function DashboardPage() {
  return (
    <Box>
      {/* Page heading + quick actions */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 3 }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Overview
          </Typography>
          <Typography color="text.secondary">
            Welcome back! Here&apos;s your store summary.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            component={Link}
            href="/products"
            variant="outlined"
            color="inherit"
            startIcon={<AddIcon />}
            sx={{ flex: { xs: 1, sm: 'none' } }}
          >
            Product
          </Button>
          <Button
            component={Link}
            href="/income"
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ flex: { xs: 1, sm: 'none' } }}
          >
            Record sale
          </Button>
        </Stack>
      </Stack>

      {/* Summary cards */}
      <Grid container spacing={2}>
        {summary.map(({ title, value, note, icon: Icon }) => (
          <Grid key={title} size={{ xs: 6, lg: 3 }}>
            <Card variant="outlined" sx={cardSx}>
              <CardContent>
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Typography color="text.secondary" variant="body2">
                    {title}
                  </Typography>
                  <Avatar
                    variant="rounded"
                    sx={{ width: 34, height: 34, bgcolor: 'action.hover', color: 'text.primary' }}
                  >
                    <Icon fontSize="small" />
                  </Avatar>
                </Stack>

                <Typography
                  sx={{ fontWeight: 700, mt: 1, fontSize: { xs: '1.15rem', sm: '1.5rem' } }}
                >
                  {value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {note}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Chart + low stock */}
      <Grid container spacing={2} sx={{ mt: 0.5 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card variant="outlined" sx={cardSx}>
            <CardContent>
              <Stack
                direction="row"
                sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>This week</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Income vs expenses
                  </Typography>
                </Box>

                <Stack direction="row" spacing={2}>
                  <Legend color="primary.main" label="Income" />
                  <Legend color="text.disabled" label="Expenses" />
                </Stack>
              </Stack>

              {/* Simple CSS bar chart. Swap for a chart library when needed. */}
              <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: { xs: 1, sm: 2 }, height: 220 }}>
                {week.map(({ day, income, expense }) => (
                  <Box
                    key={day}
                    sx={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column' }}
                  >
                    <Box
                      sx={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center',
                        gap: 0.5,
                      }}
                    >
                      <Box
                        title={peso(income)}
                        sx={{
                          width: { xs: 10, sm: 16 },
                          height: `${(income / maxValue) * 100}%`,
                          bgcolor: 'primary.main',
                          borderRadius: '4px 4px 0 0',
                        }}
                      />
                      <Box
                        title={peso(expense)}
                        sx={{
                          width: { xs: 10, sm: 16 },
                          height: `${(expense / maxValue) * 100}%`,
                          bgcolor: 'text.disabled',
                          borderRadius: '4px 4px 0 0',
                        }}
                      />
                    </Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ textAlign: 'center', mt: 1 }}
                    >
                      {day}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card variant="outlined" sx={cardSx}>
            <CardContent>
              <Stack
                direction="row"
                sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}
              >
                <Typography sx={{ fontWeight: 700 }}>Low stock</Typography>
                <Button component={Link} href="/inventory" size="small" color="inherit">
                  View all
                </Button>
              </Stack>

              <List disablePadding>
                {lowStock.map((item, i) => (
                  <Box key={item.name}>
                    {i > 0 && <Divider component="li" />}
                    <ListItem disableGutters sx={{ py: 1.25 }}>
                      <ListItemText
                        primary={item.name}
                        slotProps={{ primary: { noWrap: true, sx: { fontSize: '0.9rem', fontWeight: 500 } } }}
                      />
                      <Chip
                        size="small"
                        variant="outlined"
                        color={item.left <= 3 ? 'error' : 'warning'}
                        label={`${item.left} left`}
                      />
                    </ListItem>
                  </Box>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent transactions */}
      <Card variant="outlined" sx={{ ...cardSx, mt: 2 }}>
        <CardContent>
          <Stack
            direction="row"
            sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}
          >
            <Typography sx={{ fontWeight: 700 }}>Recent activity</Typography>
            <Button component={Link} href="/income" size="small" color="inherit">
              View all
            </Button>
          </Stack>

          <List disablePadding>
            {transactions.map((t, i) => {
              const isIncome = t.type === 'income';
              return (
                <Box key={t.label + t.time}>
                  {i > 0 && <Divider component="li" />}
                  <ListItem disableGutters sx={{ py: 1.5 }}>
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          width: 36,
                          height: 36,
                          bgcolor: 'action.hover',
                          color: isIncome ? 'success.main' : 'error.main',
                        }}
                      >
                        {isIncome ? (
                          <ArrowDownwardIcon fontSize="small" />
                        ) : (
                          <ArrowUpwardIcon fontSize="small" />
                        )}
                      </Avatar>
                    </ListItemAvatar>

                    <ListItemText
                      primary={t.label}
                      secondary={t.time}
                      slotProps={{ primary: { noWrap: true, sx: { fontWeight: 500 } } }}
                    />

                    <Typography
                      sx={{ fontWeight: 700, color: isIncome ? 'success.main' : 'error.main' }}
                    >
                      {isIncome ? '+' : '-'}
                      {peso(t.amount)}
                    </Typography>
                  </ListItem>
                </Box>
              );
            })}
          </List>
        </CardContent>
      </Card>
    </Box>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
      <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: color }} />
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
    </Stack>
  );
}