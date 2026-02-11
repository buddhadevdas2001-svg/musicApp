import React from 'react';
import { Button } from '@mui/material';

interface ViewToggleButtonProps {
  isGridView: boolean;
  toggleView: () => void;
}

const ViewToggleButton: React.FC<ViewToggleButtonProps> = ({ isGridView, toggleView }) => {
  return (
    <Button variant="outlined" onClick={toggleView}>
      {isGridView ? 'Switch to List View' : 'Switch to Grid View'}
    </Button>
  );
};

export default ViewToggleButton;
