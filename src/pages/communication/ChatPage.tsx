import React from 'react';
import { Box, Typography } from '@mui/material';

const ChatPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Chat
      </Typography>
      <Typography color="text.secondary">
        Apps / Chat
      </Typography>
    </Box>
  );
};

export default ChatPage;
