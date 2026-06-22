import React from 'react';
import { Box, Typography } from '@mui/material';

const SearchResultsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Search Results
      </Typography>
      <Typography color="text.secondary">
        Pages / Search Results
      </Typography>
    </Box>
  );
};

export default SearchResultsPage;
