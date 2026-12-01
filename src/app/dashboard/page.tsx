import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
} from '@mui/material';

const summary = [
  { title: 'Total Products', value: '0' },
  { title: 'Total Inventory', value: '₱0.00' },
  { title: "Today's Income", value: '₱0.00' },
  { title: "Today's Expenses", value: '₱0.00' },
];

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        Overview
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Welcome back! Here's your store summary.
      </Typography>

      <Grid container spacing={2}>
        {summary.map((item) => (
          <Grid
            key={item.title}
            size={{ xs: 12, sm: 6, lg: 3 }}
          >
            <Card>
              <CardContent>
                <Typography
                  color="text.secondary"
                  variant="body2"
                >
                  {item.title}
                </Typography>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, mt: 1 }}
                >
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}