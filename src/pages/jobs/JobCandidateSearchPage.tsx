import React from 'react';
import { Box, Typography } from '@mui/material';

const JobCandidateSearchPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Candidate Search
      </Typography>
      <Typography color="text.secondary">
        Jobs / Candidate Search
      </Typography>
    </Box>
  );
};

export default JobCandidateSearchPage;
