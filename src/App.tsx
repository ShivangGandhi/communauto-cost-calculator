import React, { useState } from 'react';
import {
  AppBar, Box, Typography, Container, Paper,
  Fab, Accordion, AccordionSummary, AccordionDetails,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, CssBaseline, ThemeProvider, createTheme, Toolbar
} from '@mui/material';
import { PlayArrow, Stop, Refresh, ExpandMore } from '@mui/icons-material';

import { useTimer } from './hooks/useTimer';
import { CustomToggle } from './components/CustomToggle';
import { FloatingSummary } from './components/FloatingSummary';
import { TripDetails } from './components/TripDetails';
import { CostAnalysis } from './components/CostAnalysis';
import { AccordionSection } from './components/AccordionSection';
import { formatCurrency, formatTime, computeTotal, billableMinutesSoFar } from './utils';
import { PRICING, DERIVED_CONSTANTS } from './constants';
import { Inputs } from './types';

const theme = createTheme({
  palette: {
    primary: {
      main: '#3b82f6',
    },
    secondary: {
      main: '#6b7280',
    },
  },
});

function App() {
  const { tripRunning, elapsedSec, tripStopped, handleStart, handleStop, handleReset } = useTimer();
  const [useTimerMinutes, setUseTimerMinutes] = useState(true);
  const [refueledEligible, setRefueledEligible] = useState(false);
  const [kmInput, setKmInput] = useState(20.0);
  const [manualMinutes, setManualMinutes] = useState<number | ''>('');

  const handleResetAll = () => {
    handleReset();
    setUseTimerMinutes(true);
    setRefueledEligible(false);
    setKmInput(20.0);
  };

  const currentMinutes = (useTimerMinutes && (tripRunning || tripStopped)) ? elapsedSec / 60.0 : (manualMinutes || 0);
  const minutes = currentMinutes;

  const billableNoPass = billableMinutesSoFar(currentMinutes, false);
  const remainingToDeadline = DERIVED_CONSTANTS.REFUEL_BENEFIT_LIMIT - billableNoPass;

  // Calculate results
  const resultOff = computeTotal({
    minutes,
    km: kmInput,
    refueled: refueledEligible,
    fuel_eligible: refueledEligible,
    use_pass: false
  }, true);

  const resultOn = computeTotal({
    minutes,
    km: kmInput,
    refueled: refueledEligible,
    fuel_eligible: refueledEligible,
    use_pass: true
  }, true);

  const savings = Math.abs(resultOff.grand_total - resultOn.grand_total);
  const usePass = resultOn.grand_total < resultOff.grand_total;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Main Navbar */}
      <AppBar position="fixed" sx={{ bgcolor: 'white', color: 'text.primary', boxShadow: 0 }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Communauto
          </Typography>
          <IconButton onClick={handleResetAll} color="inherit">
            <Refresh />
          </IconButton>
        </Toolbar>
      </AppBar>

      <FloatingSummary
        elapsedSec={elapsedSec}
        tripRunning={tripRunning}
        tripStopped={tripStopped}
        bestCost={Math.min(resultOff.grand_total, resultOn.grand_total)}
        usePass={usePass}
        savings={savings}
        remainingToDeadline={remainingToDeadline}
        refueledEligible={refueledEligible}
      />

      {/* Floating Timer Controls */}
      <Box sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 1000 }}>
        <Fab
          color={tripRunning ? 'secondary' : 'primary'}
          onClick={tripRunning ? handleStop : handleStart}
          size="large"
        >
          {tripRunning ? <Stop /> : <PlayArrow />}
        </Fab>
      </Box>

      {/* Main Content */}
      <Container maxWidth="lg" sx={{ mt: { xs: 20, sm: 18 }, mb: 4, px: { xs: 1, sm: 2 } }}>
        {(tripRunning || tripStopped) && (
          <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3, textAlign: 'center', boxShadow: 0 }}>
            <Typography variant="h5" gutterBottom>Trip Timer</Typography>
            <Typography variant="h3" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '2rem', sm: '3rem' } }}>
              {formatTime(elapsedSec)}
            </Typography>
            <Typography variant="body2" color="text.secondary">Current Time</Typography>
          </Paper>
        )}

        <AccordionSection title="Trip Details">
          <TripDetails
            useTimerMinutes={useTimerMinutes}
            setUseTimerMinutes={setUseTimerMinutes}
            tripRunning={tripRunning}
            tripStopped={tripStopped}
            minutes={minutes}
            manualMinutes={manualMinutes}
            setManualMinutes={setManualMinutes}
            kmInput={kmInput}
            setKmInput={setKmInput}
            refueledEligible={refueledEligible}
            setRefueledEligible={setRefueledEligible}
            currentMinutes={currentMinutes}
            billableNoPass={billableNoPass}
            remainingToDeadline={remainingToDeadline}
          />
        </AccordionSection>

        <AccordionSection title="Cost Analysis">
          <CostAnalysis
            usePass={usePass}
            savings={savings}
            resultOff={resultOff}
            refueledEligible={refueledEligible}
          />
        </AccordionSection>

        <AccordionSection title="Cost Summary">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, sm: 3 }, mb: 3 }}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                {formatCurrency(resultOff.grand_total)}
              </Typography>
              <Typography variant="body2" color="text.secondary">Without FLEX Pass</Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main', fontSize: { xs: '1.5rem', sm: '2rem' } }}>
                {formatCurrency(resultOn.grand_total)}
              </Typography>
              <Typography variant="body2" color="text.secondary">With FLEX Pass</Typography>
            </Paper>
          </Box>

          <Typography variant="h6" gutterBottom>Key Cost Drivers:</Typography>
          <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            {/* Mobile Card Layout */}
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Time Cost</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(resultOff.duration_cost)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(resultOn.duration_cost)}</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Protection</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(resultOff.protection_cost)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(resultOn.protection_cost)}</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>FLEX Pass Fee</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>—</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatCurrency(resultOn.pass_cost_tax_incl)}</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>Total</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>Without FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{formatCurrency(resultOff.grand_total)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>With FLEX Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>{formatCurrency(resultOn.grand_total)}</Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
          <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto', boxShadow: 0, display: { xs: 'none', sm: 'block' } }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell><strong>Component</strong></TableCell>
                  <TableCell><strong>Without FLEX Pass</strong></TableCell>
                  <TableCell><strong>With FLEX Pass</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>Time Cost</TableCell>
                  <TableCell>{formatCurrency(resultOff.duration_cost)}</TableCell>
                  <TableCell>{formatCurrency(resultOn.duration_cost)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Protection</TableCell>
                  <TableCell>{formatCurrency(resultOff.protection_cost)}</TableCell>
                  <TableCell>{formatCurrency(resultOn.protection_cost)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>FLEX Pass Fee</TableCell>
                  <TableCell>—</TableCell>
                  <TableCell>{formatCurrency(resultOn.pass_cost_tax_incl)}</TableCell>
                </TableRow>
                <TableRow sx={{ bgcolor: 'grey.50' }}>
                  <TableCell><strong>Total</strong></TableCell>
                  <TableCell><strong>{formatCurrency(resultOff.grand_total)}</strong></TableCell>
                  <TableCell><strong>{formatCurrency(resultOn.grand_total)}</strong></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionSection>

        <AccordionSection title="Advanced Calculation Details">
          <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            {/* Mobile Card Layout */}
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Trip Duration</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{resultOff.minutes_total.toFixed(0)} min</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{resultOn.minutes_total.toFixed(0)} min</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Billing Adjustment</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>-{resultOff.system_grace_applied.toFixed(0)} min</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>-{resultOn.system_grace_applied.toFixed(0)} min</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>After Adjustment</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{resultOff.minutes_after_grace.toFixed(0)} min</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{resultOn.minutes_after_grace.toFixed(0)} min</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>FLEX Pass Discount</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>-{resultOff.pass_minutes_applied.toFixed(0)} min</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>-{resultOn.pass_minutes_applied.toFixed(0)} min</Typography>
                </Box>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Billable Minutes</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">Without Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{resultOff.minutes_after_refuel.toFixed(0)} min</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">With Pass:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{resultOn.minutes_after_refuel.toFixed(0)} min</Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
          <TableContainer sx={{ overflowX: 'auto', display: { xs: 'none', sm: 'block' } }}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Component</TableCell>
                  <TableCell>Without FLEX Pass</TableCell>
                  <TableCell>With FLEX Pass</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow><TableCell>Trip Duration (displayed)</TableCell><TableCell>{resultOff.minutes_total.toFixed(0)} min</TableCell><TableCell>{resultOn.minutes_total.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>Billing Adjustment Applied</TableCell><TableCell>-{resultOff.system_grace_applied.toFixed(0)} min</TableCell><TableCell>-{resultOn.system_grace_applied.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>After Billing Adjustment</TableCell><TableCell>{resultOff.minutes_after_grace.toFixed(0)} min</TableCell><TableCell>{resultOn.minutes_after_grace.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>FLEX Pass Discount</TableCell><TableCell>-{resultOff.pass_minutes_applied.toFixed(0)} min</TableCell><TableCell>-{resultOn.pass_minutes_applied.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>After FLEX Discount</TableCell><TableCell>{resultOff.minutes_after_pass.toFixed(0)} min</TableCell><TableCell>{resultOn.minutes_after_pass.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>Fuel Credit Eligible</TableCell><TableCell>{resultOff.refuel_credit_possible ? 'Yes' : 'No'}</TableCell><TableCell>{resultOn.refuel_credit_possible ? 'Yes' : 'No'}</TableCell></TableRow>
                <TableRow><TableCell>Fuel Credit Applied</TableCell><TableCell>-{resultOff.refuel_credit_minutes_used.toFixed(0)} min</TableCell><TableCell>-{resultOn.refuel_credit_minutes_used.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>Billable Minutes</TableCell><TableCell>{resultOff.minutes_after_refuel.toFixed(0)} min</TableCell><TableCell>{resultOn.minutes_after_refuel.toFixed(0)} min</TableCell></TableRow>
                <TableRow><TableCell>Time Cost (before cap)</TableCell><TableCell>{formatCurrency(resultOff.duration_raw)}</TableCell><TableCell>{formatCurrency(resultOn.duration_raw)}</TableCell></TableRow>
                <TableRow><TableCell>Hourly Cap Applied</TableCell><TableCell>{resultOff.duration_capped ? 'Yes' : 'No'}</TableCell><TableCell>{resultOn.duration_capped ? 'Yes' : 'No'}</TableCell></TableRow>
                <TableRow><TableCell>Time Cost (final)</TableCell><TableCell>{formatCurrency(resultOff.duration_cost)}</TableCell><TableCell>{formatCurrency(resultOn.duration_cost)}</TableCell></TableRow>
                <TableRow><TableCell>Distance Cost</TableCell><TableCell>{formatCurrency(resultOff.distance_cost)}</TableCell><TableCell>{formatCurrency(resultOn.distance_cost)}</TableCell></TableRow>
                <TableRow><TableCell>Protection Cost</TableCell><TableCell>{formatCurrency(resultOff.protection_cost)}</TableCell><TableCell>{formatCurrency(resultOn.protection_cost)}</TableCell></TableRow>
                <TableRow><TableCell>Subtotal</TableCell><TableCell>{formatCurrency(resultOff.subtotal)}</TableCell><TableCell>{formatCurrency(resultOn.subtotal)}</TableCell></TableRow>
                <TableRow><TableCell>Tax (14%)</TableCell><TableCell>{formatCurrency(resultOff.tax)}</TableCell><TableCell>{formatCurrency(resultOn.tax)}</TableCell></TableRow>
                <TableRow><TableCell>Total</TableCell><TableCell>{formatCurrency(resultOff.total_with_tax)}</TableCell><TableCell>{formatCurrency(resultOn.total_with_tax)}</TableCell></TableRow>
                <TableRow><TableCell>FLEX Pass Fee</TableCell><TableCell>—</TableCell><TableCell>{formatCurrency(resultOn.pass_cost_tax_incl)}</TableCell></TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </AccordionSection>

        <AccordionSection title="Rate Information" defaultExpanded={false}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
            <Box>
              <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>Time & Distance</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Rate per minute:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${PRICING.PER_MIN}/min</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Hourly maximum:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${PRICING.HOURLY_CAP}/hour</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Distance included:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{PRICING.KM_INCLUDED} km</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Additional distance:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${PRICING.PER_KM_OVER}/km</Typography>
                </Box>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, bgcolor: '#f8f9fa' }}>
                <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>Other Charges</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Protection base:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${PRICING.PROT_BASE}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Protection per hour:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${PRICING.PROT_PER_HOUR}/hour</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Tax rate:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{(PRICING.TAX_RATE * 100).toFixed(0)}%</Typography>
                </Box>
              </Paper>
            </Box>

            <Box>
              <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#f8f9fa' }}>
                <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>FLEX Pass</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Pass cost:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${PRICING.PASS_PRICE} for {PRICING.PASS_TRIPS} uses</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Cost per use:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>${DERIVED_CONSTANTS.PASS_COST_PER_USE_TAX_INCL.toFixed(2)} (incl. tax)</Typography>
                </Box>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, bgcolor: '#f8f9fa' }}>
                <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>Credits & Adjustments</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Fuel credit:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>20 min</Typography>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                  (≥$20 purchase, ≤60 min trip)
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Billing adjustment:</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>~2 min deducted</Typography>
                </Box>
              </Paper>
            </Box>
          </Box>
        </AccordionSection>

        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 4, fontStyle: 'italic' }}>
          Note: Actual charges may vary slightly due to system rounding. This calculator is for estimation purposes.
        </Typography>
      </Container>
    </ThemeProvider>
  );
}

export default App;