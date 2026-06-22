import React from 'react';
import { Box, Typography } from '@mui/material';

const NavbarPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Navbar
      </Typography>
      <Typography color="text.secondary">
        Elements / Navbar
      </Typography>
    </Box>
  );
};

export default NavbarPage;
