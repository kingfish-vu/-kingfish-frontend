import React from 'react';
import { Box, Typography } from '@mui/material';

const InvoiceCreatePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Create Invoice
      </Typography>
      <Typography color="text.secondary">
        Invoices / Create
      </Typography>
    </Box>
  );
};

export default InvoiceCreatePage;
