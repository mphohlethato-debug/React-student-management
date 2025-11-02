import React, { useState } from 'react';
import { TextField, Button, Box, Paper, Typography } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export default function Signup() {
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setErr('');

    if (form.password !== form.confirmPassword) {
      setErr("Passwords do not match");
      return;
    }

    try {
      // Call backend register endpoint
      await axios.post(`${API}/api/auth/register`, {
        username: form.username,
        password: form.password,
        role: 'admin', // Force role as admin
      });

      // Redirect to login after successful signup
      navigate('/login');
    } catch (error) {
      setErr(error.response?.data?.error || error.message);
    }
  }

  return (
    <Box maxWidth={500} mx="auto" mt={8}>
      <Paper sx={{ p: 5, bgcolor: '#f3f6f9', borderRadius: 3, boxShadow: 6 }}>
        <Typography variant="h5" mb={3} sx={{ color: '#1e3d59', fontWeight: 'bold', textAlign: 'center' }}>
          Signup - Create Admin
        </Typography>
        <form onSubmit={submit}>
          <TextField
            fullWidth
            label="Username"
            margin="normal"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            sx={{ bgcolor: '#ffffff', borderRadius: 1 }}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            sx={{ bgcolor: '#ffffff', borderRadius: 1 }}
          />
          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            margin="normal"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            sx={{ bgcolor: '#ffffff', borderRadius: 1 }}
          />
          {err && (
            <Typography color="error" sx={{ mt: 1, mb: 1, textAlign: 'center' }}>
              {err}
            </Typography>
          )}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
              bgcolor: '#ff6b6b',
              '&:hover': { bgcolor: '#ff4757' },
              fontWeight: 'bold',
              fontSize: '1rem',
            }}
          >
            Signup
          </Button>
        </form>
        <Typography mt={2} textAlign="center" sx={{ color: '#666' }}>
          Already have an account?{' '}
          <Button variant="text" sx={{ color: '#1e3d59' }} onClick={() => navigate('/login')}>
            Login
          </Button>
        </Typography>
      </Paper>
    </Box>
  );
}
