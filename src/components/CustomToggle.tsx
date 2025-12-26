import React from 'react';
import { Box, Typography, styled } from '@mui/material';

const ToggleSwitch = styled('div')(({ theme }) => ({
  position: 'relative',
  width: '3rem',
  height: '1.5rem',
  marginRight: '0.75rem',
  '& input': {
    opacity: 0,
    width: 0,
    height: 0,
  },
  '& .slider': {
    position: 'absolute',
    cursor: 'pointer',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ccc',
    transition: '0.3s',
    borderRadius: '1.5rem',
    '&:before': {
      position: 'absolute',
      content: '""',
      height: '1.125rem',
      width: '1.125rem',
      left: '0.1875rem',
      bottom: '0.1875rem',
      backgroundColor: 'white',
      transition: '0.3s',
      borderRadius: '50%',
    },
  },
  '& input:checked + .slider': {
    backgroundColor: theme.palette.primary.main,
  },
  '& input:checked + .slider:before': {
    transform: 'translateX(1.5rem)',
  },
}));

interface CustomToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export const CustomToggle: React.FC<CustomToggleProps> = ({ checked, onChange, label }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, cursor: 'pointer' }} onClick={() => onChange(!checked)}>
    <ToggleSwitch>
      <input type="checkbox" checked={checked} onChange={() => {}} />
      <span className="slider" />
    </ToggleSwitch>
    <Typography variant="body1">{label}</Typography>
  </Box>
);