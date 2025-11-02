import React, { useEffect, useState } from 'react';
import {
  Paper,
  Typography,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Select,
  MenuItem,
  Box,
  Card,
  CardContent,
  Modal,
  Grid,
  Chip
} from '@mui/material';
import axios from 'axios';
import { getToken } from '../utils/auth';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [stats, setStats] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [form, setForm] = useState({
    order_id: '',
    customer_name: '',
    product_ordered: '',
    quantity: 1,
    order_status: 'Pending',
    order_date: '',
  });

  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, [q, status, page]);

  async function fetchOrders() {
    const params = new URLSearchParams();
    if (q) params.append('q', q);
    if (status) params.append('status', status);
    params.append('page', page);
    try {
      const res = await axios.get(`${API}/api/orders?` + params.toString(), {
        headers: { Authorization: 'Bearer ' + getToken() },
      });
      setOrders(res.data);
    } catch (e) {
      console.error(e);
    }
  }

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

  async function remove(id) {
    if (!window.confirm('Delete this order?')) return;
    try {
      await axios.delete(`${API}/api/orders/${id}`, {
        headers: { Authorization: 'Bearer ' + getToken() },
      });
      fetchOrders();
      fetchStats();
    } catch (e) {
      alert(e.response?.data?.error || e.message);
    }
  }

  const openModal = (order = null) => {
    if (order) {
      setForm(order);
    } else {
      const now = new Date();
      const newOrderId = 'ORD-' + now.getTime(); // unique ID
      setForm({
        order_id: newOrderId,
        customer_name: '',
        product_ordered: '',
        quantity: 1,
        order_status: 'Pending',
        order_date: now.toISOString().split('T')[0],
      });
    }
    setEditingOrder(order);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingOrder(null);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!form.customer_name || !form.product_ordered || !form.quantity) {
      alert('Please fill all required fields.');
      return;
    }

    const payload = {
      ...form,
      quantity: Number(form.quantity),
      order_date: editingOrder ? form.order_date : new Date().toISOString().split('T')[0],
    };

    try {
      if (editingOrder) {
        await axios.put(`${API}/api/orders/${editingOrder.id}`, payload, {
          headers: { Authorization: 'Bearer ' + getToken() },
        });
      } else {
        await axios.post(`${API}/api/orders`, payload, {
          headers: { Authorization: 'Bearer ' + getToken() },
        });
      }
      fetchOrders();
      fetchStats();
      closeModal();
    } catch (e) {
      alert(e.response?.data?.error || e.message);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 4, color: '#004d40', textAlign: 'center' }}>
        Orders Management
      </Typography>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#e0f2f1', borderRadius: 3, p: 2 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#004d40' }}>Total Orders</Typography>
              <Typography variant="h3" sx={{ color: '#00796b' }}>{stats?.total ?? '—'}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#ffe0b2', borderRadius: 3, p: 2 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#ff6f00' }}>Pending Orders</Typography>
              <Typography variant="h3" sx={{ color: '#ff8f00' }}>
                {stats?.byStatus?.find((s) => s.order_status === 'Pending')?.count ?? 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3}>
          <Card sx={{ bgcolor: '#c8e6c9', borderRadius: 3, p: 2 }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#2e7d32' }}>Completed Orders</Typography>
              <Typography variant="h3" sx={{ color: '#388e3c' }}>
                {stats?.byStatus?.find((s) => s.order_status === 'Completed')?.count ?? 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={3} sx={{ display: 'flex', alignItems: 'center' }}>
          <Button variant="contained" fullWidth sx={{ bgcolor: '#00796b', color: '#fff', fontWeight: 'bold', py: 1.5 }}
            onClick={() => openModal()}
          >
            Create Order
          </Button>
        </Grid>
      </Grid>

      {/* Search and filter */}
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField
          label="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          sx={{ flex: 1, bgcolor: '#f1f8e9', borderRadius: 1 }}
        />
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          displayEmpty
          sx={{ minWidth: 160, bgcolor: '#f1f8e9', borderRadius: 1 }}
        >
          <MenuItem value="">All Statuses</MenuItem>
          <MenuItem value="Pending">Pending</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </Select>
      </Box>

      {/* Orders Table */}
      <Paper sx={{ p: 2, borderRadius: 3, bgcolor: '#f3f6f9' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Qty</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell>{o.order_id}</TableCell>
                <TableCell>{o.customer_name}</TableCell>
                <TableCell>{o.product_ordered}</TableCell>
                <TableCell>{o.quantity}</TableCell>
                <TableCell>{o.order_date}</TableCell>
                <TableCell>
                  <Chip
                    label={o.order_status}
                    color={o.order_status === 'Pending' ? 'warning' : 'success'}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <IconButton onClick={() => openModal(o)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(o.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Modal for create/edit */}
      <Modal open={modalOpen} onClose={closeModal}>
        <Paper
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            p: 4,
            width: 400,
            borderRadius: 3,
            bgcolor: '#ffffff',
            boxShadow: 24
          }}
        >
          <Typography variant="h6" mb={2} sx={{ textAlign: 'center' }}>
            {editingOrder ? 'Edit Order' : 'Create Order'}
          </Typography>
          <form onSubmit={submitForm}>
            <TextField
              fullWidth
              label="Customer Name"
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              sx={{ mb: 2, bgcolor: '#f1f8e9', borderRadius: 1 }}
              required
            />
            <TextField
              fullWidth
              label="Product"
              value={form.product_ordered}
              onChange={(e) => setForm({ ...form, product_ordered: e.target.value })}
              sx={{ mb: 2, bgcolor: '#f1f8e9', borderRadius: 1 }}
              required
            />
            <TextField
              fullWidth
              label="Quantity"
              type="number"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              sx={{ mb: 2, bgcolor: '#f1f8e9', borderRadius: 1 }}
              required
            />
            <TextField
              fullWidth
              label="Order Date"
              type="date"
              value={form.order_date}
              onChange={(e) => setForm({ ...form, order_date: e.target.value })}
              sx={{ mb: 2, bgcolor: '#f1f8e9', borderRadius: 1 }}
              InputLabelProps={{ shrink: true }}
            />
            <Select
              fullWidth
              value={form.order_status}
              onChange={(e) => setForm({ ...form, order_status: e.target.value })}
              sx={{ mb: 3, bgcolor: '#f1f8e9', borderRadius: 1 }}
            >
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
            </Select>
            <Button type="submit" variant="contained" fullWidth sx={{ bgcolor: '#00796b', color: '#fff', py: 1.5 }}>
              {editingOrder ? 'Update Order' : 'Create Order'}
            </Button>
          </form>
        </Paper>
      </Modal>
    </Box>
  );
}
