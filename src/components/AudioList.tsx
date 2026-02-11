import React from 'react';
import PlaylistItem from './PlaylistItem';
import { Grid, List, ListItem, ListItemText } from '@mui/material';

interface AudioListProps {
  files: File[];
  onPlay: (index: number) => void;
  currentSongIndex: number;
  isGridView: boolean;
}

const AudioList: React.FC<AudioListProps> = ({ files, onPlay, currentSongIndex, isGridView }) => {
  return (
    <div>
      {isGridView ? (
        <Grid container spacing={2}>
          {files.map((file, index) => (
            <Grid item xs={6} key={index}>
              <PlaylistItem
                file={file}
                isPlaying={currentSongIndex === index}
                onPlay={() => onPlay(index)}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <List>
          {files.map((file, index) => (
            <ListItem
              button
              key={index}
              onClick={() => onPlay(index)}
              sx={{ backgroundColor: currentSongIndex === index ? 'green' : 'transparent' }}
            >
              <ListItemText primary={file.name} />
            </ListItem>
          ))}
        </List>
      )}
    </div>
  );
};

export default AudioList;
