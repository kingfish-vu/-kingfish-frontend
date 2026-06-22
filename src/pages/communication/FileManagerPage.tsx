import React from 'react';
import { Box, Typography } from '@mui/material';

const FileManagerPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        File Manager
      </Typography>
      <Typography color="text.secondary">
        Apps / File Manager
      </Typography>
    </Box>
  );
};

export default FileManagerPage;
