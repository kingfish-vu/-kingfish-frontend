import React from 'react';
import { Box, Typography } from '@mui/material';

const CreatePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Create NFT
      </Typography>
      <Typography color="text.secondary">
        NFT / Create
      </Typography>
    </Box>
  );
};

export default CreatePage;
