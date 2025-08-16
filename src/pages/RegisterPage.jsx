// src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import {
  Paper,
  TextField,
  Button,
  Typography,
  Stack,
  Snackbar,
  Alert
} from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successSnackbar, setSuccessSnackbar] = useState(false);

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Գրանցումը ձախողվեց');

      setSuccessSnackbar(true);
      setForm({ name: '', email: '', password: '' });

      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ maxWidth: 400, mx: 'auto', mt: 10, p: 4 }}>
      <Typography variant="h5" align="center" gutterBottom>
        Գրանցում
      </Typography>

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            name="name"
            label="Անուն"
            value={form.name}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            name="email"
            label="Էլ․ հասցե"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            required
          />
          <TextField
            name="password"
            label="Գաղտնաբառ"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            required
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Գրանցվում է...' : 'Գրանցվել'}
          </Button>
          <Typography variant="body2" align="center">
            Արդեն ունե՞ս հաշիվ։ <Link to="/login">Մուտք գործիր այստեղ</Link>
          </Typography>
        </Stack>
      </form>

      {/* Error Snackbar */}
      <Snackbar
        open={!!error}
        autoHideDuration={4000}
        onClose={() => setError('')}
      >
        <Alert severity="error" onClose={() => setError('')}>
          {error}
        </Alert>
      </Snackbar>

      {/* Success Snackbar */}
      <Snackbar
        open={successSnackbar}
        autoHideDuration={3000}
        onClose={() => setSuccessSnackbar(false)}
      >
        <Alert severity="success" onClose={() => setSuccessSnackbar(false)}>
          ✅ Գրանցումը հաջողվեց։ Վերաուղղում դեպի մուտք...
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default RegisterPage;
