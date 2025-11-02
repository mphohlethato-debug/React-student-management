import React, { useEffect, useState } from 'react';
import {
  Paper,
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
} from '@mui/material';
import axios from 'axios';
import { getToken } from '../utils/auth';
import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentOrders();
  }, []);

  async function fetchStats() {
    try {
      const res = await axios.get(`${API}/api/stats/overview`, {
        headers: { Authorization: 'Bearer ' + getToken() },
      });
      setStats(res.data);
    } catch (e) {
      console.error(e);
    }
  }

  async function fetchRecentOrders() {
    try {
      const res = await axios.get(`${API}/api/orders?perPage=5`, {
        headers: { Authorization: 'Bearer ' + getToken() },
      });
      setRecentOrders(res.data);
    } catch (e) {
      console.error(e);
    }
  }

  const COLORS = ['#00796b', '#26a69a', '#ff6b6b', '#ffa726'];

  // Prepare data for radial bar chart
  const radialData =
    stats?.byStatus?.map((s, index) => ({
      name: s.order_status,
      value: s.count,
      fill: COLORS[index % COLORS.length],
    })) || [];

  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h3"
        fontWeight="bold"
        sx={{ mb: 4, color: '#004d40', textAlign: 'center' }}
      >
        Dashboard Overview
      </Typography>

      <Grid container spacing={3}>
        {/* Total Orders */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
              bgcolor: '#e0f2f1',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#004d40' }}>
                Total Orders
              </Typography>
              <Typography variant="h2" fontWeight="bold" sx={{ color: '#00796b', mt: 2 }}>
                {stats?.total ?? '—'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Revenue (example placeholder) */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
              bgcolor: '#fff3e0',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#e65100' }}>
                Revenue ($)
              </Typography>
              <Typography variant="h2" fontWeight="bold" sx={{ color: '#ff6f00', mt: 2 }}>
                {(stats?.total * 25).toFixed(2) ?? '0'} {/* Example calculation */}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Pending Orders */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
              bgcolor: '#ffe0b2',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#ff6f00' }}>
                Pending Orders
              </Typography>
              <Typography variant="h2" fontWeight="bold" sx={{ color: '#ff8f00', mt: 2 }}>
                {stats?.byStatus?.find((s) => s.order_status === 'Pending')?.count ?? 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Completed Orders */}
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
              bgcolor: '#c8e6c9',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.03)' },
            }}
          >
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#2e7d32' }}>
                Completed Orders
              </Typography>
              <Typography variant="h2" fontWeight="bold" sx={{ color: '#388e3c', mt: 2 }}>
                {stats?.byStatus?.find((s) => s.order_status === 'Completed')?.count ?? 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Radial Bar Chart */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 8px 20px rgba(0,0,0,0.12)', bgcolor: '#f1f8e9' }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: '#33691e', mb: 2 }}>
                Orders by Status
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer>
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="20%"
                    outerRadius="90%"
                    barSize={15}
                    data={radialData}
                  >
                    <RadialBar
                      minAngle={15}
                      label={{ position: 'insideStart', fill: '#fff', fontSize: 12 }}
                      background
                      clockWise
                      dataKey="value"
                    />
                    <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" />
                  </RadialBarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Top Products */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 8px 20px rgba(0,0,0,0.12)', bgcolor: '#fff3e0' }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: '#e65100', mb: 2 }}>
                Top Products
              </Typography>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer>
                  <BarChart data={stats?.topProducts || []}>
                    <XAxis dataKey="product_ordered" tick={{ fill: '#bf360c', fontWeight: 'bold' }} />
                    <YAxis tick={{ fill: '#bf360c', fontWeight: 'bold' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#ffe0b2', borderRadius: 8 }} />
                    <Bar dataKey="count" fill="#ff6f00" barSize={40} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Orders Table */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3, boxShadow: '0 8px 20px rgba(0,0,0,0.12)', p: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: '#1e3d59', mb: 2 }}>
                Recent Orders
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Order ID</TableCell>
                      <TableCell>Customer</TableCell>
                      <TableCell>Product</TableCell>
                      <TableCell>Quantity</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>{order.order_id}</TableCell>
                        <TableCell>{order.customer_name}</TableCell>
                        <TableCell>{order.product_ordered}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell>{order.order_status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
