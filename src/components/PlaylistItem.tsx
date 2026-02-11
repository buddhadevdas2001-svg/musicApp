// src/components/PlaylistItem.tsx
import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface PlaylistItemProps {
  file: File;
  isPlaying: boolean;
  onPlay: () => void;
}

const PlaylistItem: React.FC<PlaylistItemProps> = ({ file, isPlaying, onPlay }) => {
  return (
    <Card onClick={onPlay} sx={{ backgroundColor: isPlaying ? 'green' : 'transparent' }}>
      <CardContent>
        <Typography variant="body2">{file.name}</Typography>
      </CardContent>
    </Card>
  );
};

export default PlaylistItem;
