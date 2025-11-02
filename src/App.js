import React, { useState } from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Login from './pages/Login';
import Signup from './pages/signup';
import { logout } from './utils/auth';

export default function App() {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);

  const ProtectedRoute = ({ children }) => {
    if (!token) return <Navigate to="/login" replace />;
    return children;
  };

  const handleLogout = () => {
    logout();
    setToken(null);
    navigate('/login');
  };

  return (
    <div>
      <AppBar
        position="static"
        sx={{
          background: 'linear-gradient(90deg, #00796b 0%, #004d40 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
          borderRadius: '0 0 20px 20px',
          mb: 4,
        }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 'bold',
                color: '#fff',
                fontFamily: "'Poppins', sans-serif",
                letterSpacing: 1,
              }}
            >
              Sweet Bakery
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {token && (
              <>
                <Button
                  component={Link}
                  to="/dashboard"
                  sx={{
                    color: '#fff',
                    fontWeight: 'bold',
                    borderRadius: 2,
                    px: 3,
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                  }}
                >
                  Dashboard
                </Button>
                <Button
                  component={Link}
                  to="/orders"
                  sx={{
                    color: '#fff',
                    fontWeight: 'bold',
                    borderRadius: 2,
                    px: 3,
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                  }}
                >
                  Orders
                </Button>
              </>
            )}

            {!token ? (
              <Button
                component={Link}
                to="/login"
                sx={{
                  color: '#fff',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  px: 3,
                  border: '1px solid #fff',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' },
                }}
              >
                Login
              </Button>
            ) : (
              <Button
                onClick={handleLogout}
                sx={{
                  color: '#fff',
                  fontWeight: 'bold',
                  borderRadius: 2,
                  px: 3,
                  border: '1px solid #fff',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' },
                }}
              >
                Logout
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login setToken={setToken} />} />
          <Route path="/signup" element={<Signup setToken={setToken} />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Container>
    </div>
  );
}
