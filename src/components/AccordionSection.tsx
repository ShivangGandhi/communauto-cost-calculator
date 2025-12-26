import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';

interface AccordionSectionProps {
  title: string;
  defaultExpanded?: boolean;
  children: React.ReactNode;
}

export const AccordionSection: React.FC<AccordionSectionProps> = ({ 
  title, 
  defaultExpanded = true, 
  children 
}) => (
  <Accordion 
    defaultExpanded={defaultExpanded} 
    sx={{ 
      mb: 3, 
      boxShadow: 0,
      '&:before': {
        display: 'none',
      },
      '&.Mui-expanded': {
        margin: 'auto',
      }
    }}
  >
    <AccordionSummary expandIcon={<ExpandMore />}>
      <Typography variant="h5">{title}</Typography>
    </AccordionSummary>
    <AccordionDetails>
      {children}
    </AccordionDetails>
  </Accordion>
);