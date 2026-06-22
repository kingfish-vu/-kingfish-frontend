import React from 'react';
import { Box, Typography } from '@mui/material';

const NavsTabsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Navs Tabs
      </Typography>
      <Typography color="text.secondary">
        Elements / Navs Tabs
      </Typography>
    </Box>
  );
};

export default NavsTabsPage;
