import React from 'react';
import { Box, Typography } from '@mui/material';

const InvoiceListPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Invoice List
      </Typography>
      <Typography color="text.secondary">
        Invoices / List
      </Typography>
    </Box>
  );
};

export default InvoiceListPage;
