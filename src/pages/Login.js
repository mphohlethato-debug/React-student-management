import React, { useState } from 'react';
import { TextField, Button, Box, Paper, Typography, Divider } from '@mui/material';
import axios from 'axios';
import { saveToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Login({ setToken }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await axios.post(`${API}/api/auth/login`, form);
      saveToken(res.data.token);
      setToken(res.data.token);
      navigate('/dashboard');
    } catch (error) {
      setErr(error.response?.data?.error || error.message);
    }
  }

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#e0f7fa"
    >
      <Paper
        sx={{
          p: 5,
          width: 500, // increased width
          borderRadius: 3,
          boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
          bgcolor: '#b2dfdb', // soft teal
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          sx={{ mb: 4, color: '#00695c' }}
        >
          Sweet Crust Bakery
        </Typography>

        <form onSubmit={submit}>
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            variant="outlined"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            sx={{
              bgcolor: '#e0f2f1',
              borderRadius: 1,
              '& .MuiOutlinedInput-root': { borderRadius: 1 },
            }}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            variant="outlined"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            sx={{
              bgcolor: '#e0f2f1',
              borderRadius: 1,
              '& .MuiOutlinedInput-root': { borderRadius: 1 },
            }}
          />

          {err && (
            <Typography color="error" align="center" sx={{ mt: 1 }}>
              {err}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              bgcolor: '#00796b',
              color: '#fff',
              fontWeight: 'bold',
              '&:hover': { bgcolor: '#004d40' },
            }}
          >
            Login
          </Button>
        </form>

        <Divider sx={{ my: 3 }} />

        <Button
          variant="outlined"
          fullWidth
          sx={{
            color: '#00796b',
            borderColor: '#00796b',
            fontWeight: 'bold',
            '&:hover': { bgcolor: '#b2dfdb', borderColor: '#004d40' },
          }}
          onClick={() => navigate('/signup')}
        >
          Sign Up
        </Button>
      </Paper>
    </Box>
  );
}
