import React from 'react';
import { Paper, Typography, Alert, Box, TextField } from '@mui/material';
import { CustomToggle } from './CustomToggle';
import { formatTime } from '../utils';
import { PRICING, DERIVED_CONSTANTS } from '../constants';

interface TripDetailsProps {
  useTimerMinutes: boolean;
  setUseTimerMinutes: (value: boolean) => void;
  tripRunning: boolean;
  tripStopped: boolean;
  minutes: number;
  manualMinutes: number | '';
  setManualMinutes: (value: number | '') => void;
  kmInput: number;
  setKmInput: (value: number) => void;
  refueledEligible: boolean;
  setRefueledEligible: (value: boolean) => void;
  currentMinutes: number;
  billableNoPass: number;
  remainingToDeadline: number;
}

export const TripDetails: React.FC<TripDetailsProps> = ({
  useTimerMinutes,
  setUseTimerMinutes,
  tripRunning,
  tripStopped,
  minutes,
  manualMinutes,
  setManualMinutes,
  kmInput,
  setKmInput,
  refueledEligible,
  setRefueledEligible,
  currentMinutes,
  billableNoPass,
  remainingToDeadline,
}) => (
  <>
    <CustomToggle
      checked={useTimerMinutes}
      onChange={setUseTimerMinutes}
      label="Use timer as trip duration"
    />

    {useTimerMinutes && (tripRunning || tripStopped) ? (
      <Alert severity="info" sx={{ mb: 2 }}>
        Duration: <strong>{minutes.toFixed(1)} min</strong> (from timer)
      </Alert>
    ) : (
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Trip Duration (minutes)</Typography>
        <TextField
          type="number"
          value={manualMinutes}
          onChange={(e) => setManualMinutes(e.target.value === '' ? '' : parseFloat(e.target.value))}
          fullWidth
          variant="outlined"
          inputProps={{ min: 0, step: 1 }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              backgroundColor: '#f8f9fa'
            }
          }}
        />
      </Box>
    )}

    <Box sx={{ mb: 2 }}>
      <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>Distance Traveled (km)</Typography>
      <TextField
        type="number"
        value={kmInput}
        onChange={(e) => setKmInput(parseFloat(e.target.value) || 0)}
        fullWidth
        variant="outlined"
        inputProps={{ min: 0, step: 1 }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            backgroundColor: '#f8f9fa'
          }
        }}
      />
    </Box>

    <CustomToggle
      checked={refueledEligible}
      onChange={setRefueledEligible}
      label="I refueled with $20+ purchase"
    />

    {!refueledEligible && (tripRunning || tripStopped) && (
      <Alert severity="warning" sx={{ mb: 2 }}>
        <Typography variant="h6" gutterBottom>Refuel Countdown</Typography>
        <Typography variant="body2" gutterBottom>
          Current time: {currentMinutes.toFixed(1)} min | Grace: -{PRICING.SYSTEM_GRACE_MINUTES} min | Billable: {billableNoPass.toFixed(1)} min
        </Typography>
        {remainingToDeadline > 0 ? (
          <>
            <Typography variant="h4" sx={{ fontWeight: 700, my: 1 }}>
              {formatTime(Math.floor(remainingToDeadline * 60))}
            </Typography>
            <Typography variant="body2">Time left to refuel</Typography>
          </>
        ) : (
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
            00:00 - Fuel credit likely ineffective now
          </Typography>
        )}
      </Alert>
    )}

    {refueledEligible && (
      <Alert severity="success">
        Refuel recorded - 20 minute credit will be applied
      </Alert>
    )}
  </>
);