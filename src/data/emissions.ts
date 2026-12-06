import type { ActivityCategory } from "../types";

export interface EmissionFactor {
  label: string;
  unit: string;
  factor: number;
}

export const factors: Record<ActivityCategory, EmissionFactor> = {
  car: { label: "Car travel", unit: "km", factor: 0.192 },
  bike: { label: "Motorbike travel", unit: "km", factor: 0.103 },
  bus: { label: "Bus travel", unit: "km", factor: 0.089 },
  flight: { label: "Air travel", unit: "km", factor: 0.255 },
  electricity: { label: "Electricity", unit: "kWh", factor: 0.716 },
  lpg: { label: "LPG usage", unit: "kg", factor: 2.98 },
  meat: { label: "Meat-based meals", unit: "meal", factor: 2.5 },
  plant: { label: "Plant-based meals", unit: "meal", factor: 0.7 },
};

export const calculateActivity = (
  category: ActivityCategory,
  quantity: number | string,
  _unit: string,
): number => {
  const factor = factors[category]?.factor ?? 0;
  return Math.max(0, Number(quantity) || 0) * factor;
};

export const formatKg = (value: number): string =>
  `${Number(value || 0).toFixed(1)} kg`;
