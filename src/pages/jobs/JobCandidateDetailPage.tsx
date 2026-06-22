import React from 'react';
import { Box, Typography } from '@mui/material';

const JobCandidateDetailPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Candidate Detail
      </Typography>
      <Typography color="text.secondary">
        Jobs / Candidate Detail
      </Typography>
    </Box>
  );
};

export default JobCandidateDetailPage;
