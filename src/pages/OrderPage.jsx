import React, { useState } from 'react';
import {
  Typography, Paper, Box, Button, TextField, Stack, Stepper, Step, StepLabel, Snackbar, Alert, Collapse
} from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

// Fix for leaflet icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const LocationPicker = ({ onPick }) => {
  const [position, setPosition] = useState(null);
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onPick(e.latlng);
    },
  });
  return position ? <Marker position={position}><Popup>Ընտրված վայր</Popup></Marker> : null;
};

const steps = ['Ընտրեք վայր', 'Լրացրեք տվյալները', 'Ուղարկեք պատվերը'];

const OrderPage = () => {
  const { token } = useAuth();
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const handleLocationPick = async (latlng) => {
    setLocation(latlng);
    setStep(1);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latlng.lat}&lon=${latlng.lng}&format=json`);
      const data = await res.json();
      setAddress(data.display_name || '');
    } catch (err) {
      setAddress('Չհաջողվեց ստանալ հասցեն');
    }
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isFormValid = () => {
    return location && form.name && form.email && form.phone;
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      setSnackbar({ open: true, message: 'Խնդրում ենք լրացնել բոլոր դաշտերը։', severity: 'error' });
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        'http://localhost:5000/api/orders',
        {
          ...form,
          lat: location.lat,
          lng: location.lng,
          address,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSnackbar({ open: true, message: '✅ Պատվերը հաջողությամբ ուղարկվեց։', severity: 'success' });
      setForm({ name: '', email: '', phone: '' });
      setLocation(null);
      setAddress('');
      setStep(0);
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Սխալ տեղի ունեցավ պատվերը ուղարկելիս։';
      setSnackbar({ open: true, message: `❌ ${msg}`, severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>Պատվերի ձևակերպում</Typography>

      <Stepper activeStep={step} alternativeLabel sx={{ mb: 3 }}>
        {steps.map(label => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      <Box sx={{ height: 400, width: '100%', mb: 3, borderRadius: 2, overflow: 'hidden' }}>
        <MapContainer center={[40.1792, 44.4991]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationPicker onPick={handleLocationPick} />
        </MapContainer>
      </Box>

      <Collapse in={!!location}>
        <Box>
          <Typography variant="body1" sx={{ mb: 1 }}>
            📍 Կոորդինատներ — Latitude: {location?.lat}, Longitude: {location?.lng}
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            📫 Հասցե — {address}
          </Typography>

          <Stack spacing={2} mb={2}>
            <TextField
              label="Անուն Ազգանուն"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              required
              error={!form.name}
              helperText={!form.name && 'Լրացնելը պարտադիր է'}
            />
            <TextField
              label="Հեռախոսահամար"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              fullWidth
              required
              error={!form.phone}
              helperText={!form.phone && 'Լրացնելը պարտադիր է'}
            />
            <TextField
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              fullWidth
              type="email"
              required
              error={!form.email}
              helperText={!form.email && 'Լրացնելը պարտադիր է'}
            />
          </Stack>

          <Button
            variant="contained"
            disabled={loading}
            onClick={handleSubmit}
            fullWidth
            size="large"
          >
            {loading ? 'Ուղարկվում է...' : '✅ Ուղարկել պատվերը'}
          </Button>
        </Box>
      </Collapse>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
};

export default OrderPage;
