import React from 'react';
import { Paper, Typography, Alert, Box } from '@mui/material';
import { formatCurrency } from '../utils';
import { CalculationResult } from '../types';

interface CostAnalysisProps {
  usePass: boolean;
  savings: number;
  resultOff: CalculationResult;
  refueledEligible: boolean;
}

export const CostAnalysis: React.FC<CostAnalysisProps> = ({
  usePass,
  savings,
  resultOff,
  refueledEligible,
}) => (
  <Alert severity={usePass ? 'success' : 'info'}>
    <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
      {usePass ? 'Use FLEX Pass this trip' : 'Don\'t use FLEX Pass this trip'} - Save {formatCurrency(savings)}
    </Typography>
    <Typography variant="body2">
      {usePass 
        ? `Because savings = ${formatCurrency(savings)} after pass cost`
        : refueledEligible 
          ? "Because refuel credit already covers most of the time cost"
          : `Because trip cost (${formatCurrency(resultOff.grand_total)}) is less than pass cost`
      }
    </Typography>
  </Alert>
);