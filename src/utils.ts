import { PRICING, DERIVED_CONSTANTS } from './constants';
import { Inputs, CalculationResult } from './types';

export const formatCurrency = (x: number): string => `$${x.toFixed(2)}`;

export const formatTime = (seconds: number): string => {
  const s = Math.max(0, seconds);
  return `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;
};

export const computeTotal = (inp: Inputs, useAdjustment: boolean = true): CalculationResult => {
  const minutes_total = inp.minutes;
  const km = inp.km;

  const adjustment = useAdjustment ? PRICING.SYSTEM_GRACE_MINUTES : 0;
  const minutes_after_grace = Math.max(0, minutes_total - adjustment);

  const pass_minutes = inp.use_pass ? 30.0 : 0.0;
  const minutes_after_pass = Math.max(0, minutes_after_grace - pass_minutes);

  const raw_before_credit = PRICING.PER_MIN * minutes_after_pass;
  const not_capped_before_credit = raw_before_credit < PRICING.HOURLY_CAP;

  const refuel_credit_possible = (
    inp.refueled && inp.fuel_eligible && (minutes_total <= 60) && not_capped_before_credit
  );
  const refuel_credit_used = refuel_credit_possible ? Math.min(20.0, minutes_after_pass) : 0.0;
  const minutes_after_refuel = Math.max(0, minutes_after_pass - refuel_credit_used);

  const duration_raw = PRICING.PER_MIN * minutes_after_refuel;
  const duration_capped = duration_raw > PRICING.HOURLY_CAP;
  const duration_final = Math.min(duration_raw, PRICING.HOURLY_CAP);

  const dist = Math.max(0, km - PRICING.KM_INCLUDED) * PRICING.PER_KM_OVER;
  const prot = PRICING.PROT_BASE + PRICING.PROT_PER_HOUR * (minutes_total / 60.0);

  const subtotal = duration_final + dist + prot;
  const tax = subtotal * PRICING.TAX_RATE;
  const total_with_tax = subtotal + tax;

  const pass_cost = inp.use_pass ? DERIVED_CONSTANTS.PASS_COST_PER_USE_TAX_INCL : 0.0;
  const grand_total = total_with_tax + pass_cost;

  return {
    minutes_total,
    system_grace_applied: adjustment,
    minutes_after_grace,
    pass_minutes_applied: pass_minutes,
    minutes_after_pass,
    refuel_credit_possible,
    refuel_credit_minutes_used: refuel_credit_used,
    minutes_after_refuel,
    duration_raw: Math.round(duration_raw * 100) / 100,
    duration_capped,
    duration_cost: Math.round(duration_final * 100) / 100,
    distance_cost: Math.round(dist * 100) / 100,
    protection_cost: Math.round(prot * 100) / 100,
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total_with_tax: Math.round(total_with_tax * 100) / 100,
    pass_cost_tax_incl: Math.round(pass_cost * 100) / 100,
    grand_total: Math.round(grand_total * 100) / 100,
  };
};

export const billableMinutesSoFar = (currentMin: number, usePass: boolean): number => {
  const grace = PRICING.SYSTEM_GRACE_MINUTES;
  const passDisc = usePass ? 30.0 : 0.0;
  return Math.max(0.0, currentMin - grace - passDisc);
};