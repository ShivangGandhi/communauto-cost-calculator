import React from 'react';
import { AppBar, Box, Typography } from '@mui/material';
import { AttachMoney, CheckCircle, Cancel, LocalGasStation } from '@mui/icons-material';
import { formatCurrency, formatTime } from '../utils';

interface FloatingSummaryProps {
  elapsedSec: number;
  tripRunning: boolean;
  tripStopped: boolean;
  bestCost: number;
  usePass: boolean;
  savings: number;
  remainingToDeadline: number;
  refueledEligible: boolean;
}

export const FloatingSummary: React.FC<FloatingSummaryProps> = ({
  elapsedSec,
  tripRunning,
  tripStopped,
  bestCost,
  usePass,
  savings,
  remainingToDeadline,
  refueledEligible,
}) => (
  <AppBar
    position="fixed"
    sx={{
      top: 55,
      bgcolor: '#f8f9fa',
      color: 'text.primary',
      boxShadow: 0,
      borderBottom: '1px solid #e5e7eb'
    }}
  >
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, py: 1.5 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr 1fr', gap: 2, alignItems: 'center' }}>
        {/* Trip Timer */}
        <Box sx={{ textAlign: 'center', py: 0.5 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.8rem' }, lineHeight: 1 }}>
            {(tripRunning || tripStopped) ? formatTime(elapsedSec) : '--:--'}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.65rem' }}>
            Trip Timer
          </Typography>
        </Box>

        {/* Lowest Cost */}
        <Box sx={{ textAlign: 'center' }}>
          <AttachMoney sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 0.5 }} />
          <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1 }}>
            {formatCurrency(bestCost)}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
            Best Cost
          </Typography>
        </Box>

        {/* Pass Recommendation & Savings */}
        <Box sx={{ textAlign: 'center' }}>
          {usePass ?
            <CheckCircle sx={{ fontSize: '0.9rem', color: 'success.main', mb: 0.5 }} /> :
            <Cancel sx={{ fontSize: '0.9rem', color: 'text.secondary', mb: 0.5 }} />
          }
          <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1 }}>
            {formatCurrency(savings)}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
            {usePass ? 'Use Pass' : 'No Pass'}
          </Typography>
        </Box>

        {/* Refuel Time Left */}
        <Box sx={{ textAlign: 'center' }}>
          <LocalGasStation sx={{ fontSize: '0.9rem', color: remainingToDeadline > 0 ? 'warning.main' : 'text.secondary', mb: 0.5 }} />
          <Typography variant="body1" sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1, color: remainingToDeadline > 0 ? 'text.primary' : 'error.main' }}>
            {!refueledEligible && (tripRunning || tripStopped)
              ? (remainingToDeadline > 0 ? formatTime(Math.floor(remainingToDeadline * 60)) : '00:00')
              : refueledEligible ? 'Done' : '--:--'
            }
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.6rem' }}>
            Refuel
          </Typography>
        </Box>
      </Box>
    </Box>
  </AppBar>
);