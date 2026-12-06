export type ActivityCategory =
  | "car"
  | "bike"
  | "bus"
  | "flight"
  | "electricity"
  | "lpg"
  | "meat"
  | "plant";

export type Theme = "light" | "dark";

export interface ActivityItem {
  id: string;
  title: string;
  category: ActivityCategory;
  quantity: number;
  unit: string;
  co2: number;
  date: string;
  note?: string;
}

export type NewActivity = Omit<ActivityItem, "id" | "co2"> & { co2?: number };

export interface ChartPoint {
  day: string;
  emissions: number;
}

export interface BarChartPoint {
  day: string;
  value: number;
}
