export interface Inputs {
  minutes: number;
  km: number;
  refueled: boolean;
  fuel_eligible: boolean;
  use_pass: boolean;
}

export interface CalculationResult {
  minutes_total: number;
  system_grace_applied: number;
  minutes_after_grace: number;
  pass_minutes_applied: number;
  minutes_after_pass: number;
  refuel_credit_possible: boolean;
  refuel_credit_minutes_used: number;
  minutes_after_refuel: number;
  duration_raw: number;
  duration_capped: boolean;
  duration_cost: number;
  distance_cost: number;
  protection_cost: number;
  subtotal: number;
  tax: number;
  total_with_tax: number;
  pass_cost_tax_incl: number;
  grand_total: number;
}