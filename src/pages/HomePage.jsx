// src/pages/HomePage.jsx
import React from 'react';
import { Typography, Paper, Box, Divider } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import CameraAltIcon from '@mui/icons-material/CameraAlt';

const HomePage = () => (
  <Paper elevation={4} sx={{ maxWidth: 700, mx: 'auto', mt: 8, p: 4 }}>
    <Typography variant="h4" gutterBottom textAlign="center" fontWeight={600}>
      <FavoriteIcon sx={{ color: 'red', mr: 1 }} />
      Մեր Ծառայությունները
    </Typography>

    <Divider sx={{ my: 2 }} />

    <Service
      icon={<CleaningServicesIcon sx={{ color: '#4caf50', fontSize: 30 }} />}
      title="Մաքրում և խնամք"
      description="Մենք ապահովում ենք գերեզմանի մակերեսի և շրջակա տարածքի մանրակրկիտ մաքրություն:"
    />

    <Service
      icon={<LocalFloristIcon sx={{ color: '#e91e63', fontSize: 30 }} />}
      title="Ծաղիկների տեղադրում"
      description="Ձեր ցանկությամբ տեղադրում ենք թարմ կամ արհեստական ծաղիկներ:"
    />

    <Service
      icon={<CameraAltIcon sx={{ color: '#1976d2', fontSize: 30 }} />}
      title="Լուսանկարների ուղարկում"
      description="Յուրաքանչյուր այցից հետո ուղարկում ենք բարձրորակ լուսանկարներ:"
    />

    <Service
      icon="📆"
      title="Պարբերական այցեր"
      description="Կարող եք ընտրել պարբերական այցերի գրաֆիկ՝ ամսական, շաբաթական կամ հատուկ օրերին:"
    />
  </Paper>
);

const Service = ({ icon, title, description }) => (
  <Box sx={{ display: 'flex', alignItems: 'start', mb: 3 }}>
    <Box sx={{ mr: 2 }}>{icon}</Box>
    <Box>
      <Typography variant="h6" fontWeight={500}>{title}</Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
    </Box>
  </Box>
);

export default HomePage;
