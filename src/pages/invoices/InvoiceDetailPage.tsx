import React from 'react';
import { Box, Typography } from '@mui/material';

const InvoiceDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Invoice Detail
      </Typography>
      <Typography color="text.secondary">
        Invoices / Detail
      </Typography>
    </Box>
  );
};

export default InvoiceDetailPage;
