// src/components/Header.jsx
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Box,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import FavoriteIcon from '@mui/icons-material/Favorite';

const Header = () => {
  const { pathname } = useLocation();
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavButton = ({ to, label }) => (
    <Button
      component={Link}
      to={to}
      color="inherit"
      sx={{
        color: pathname === to ? '#ffd700' : 'white',
        borderBottom: pathname === to ? '2px solid #ffd700' : 'none',
        borderRadius: 0,
        fontWeight: pathname === to ? 600 : 400,
        '&:hover': {
          color: '#ffd700',
          backgroundColor: 'transparent',
        },
      }}
    >
      {label}
    </Button>
  );

  return (
    <AppBar position="static" color="primary" sx={{ px: 2 }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <FavoriteIcon sx={{ mr: 1, color: '#fff' }} />
         <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}
            >
            GraveCare
        </Typography>

        </Box>

        <Stack direction="row" spacing={2}>
          <NavButton to="/" label="Գլխավոր" />

          {isAuthenticated ? (
            <>
              <NavButton to="/order" label="Պատվիրել" />
              <Button
                onClick={handleLogout}
                sx={{
                  color: 'white',
                  '&:hover': { color: '#ffd700', background: 'transparent' },
                }}
              >
                Ելք
              </Button>
            </>
          ) : (
            <>
              <NavButton to="/login" label="Մուտք" />
              <NavButton to="/register" label="Գրանցում" />
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
