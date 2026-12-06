import type { ActivityItem } from "../types";

const today = new Date();
const date = (offset: number): string => {
  const d = new Date(today);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

export const initialActivities: ActivityItem[] = [
  {
    id: "a1",
    title: "Commute by motorbike",
    category: "bike",
    quantity: 8,
    unit: "km",
    co2: 0.82,
    date: date(0),
    note: "College commute",
  },
  {
    id: "a2",
    title: "Home electricity",
    category: "electricity",
    quantity: 4.2,
    unit: "kWh",
    co2: 3.0,
    date: date(0),
    note: "Daily usage",
  },
  {
    id: "a3",
    title: "Bus journey",
    category: "bus",
    quantity: 12,
    unit: "km",
    co2: 1.07,
    date: date(-1),
    note: "City travel",
  },
  {
    id: "a4",
    title: "Meat-based meal",
    category: "meat",
    quantity: 1,
    unit: "meal",
    co2: 2.5,
    date: date(-1),
    note: "Lunch",
  },
  {
    id: "a5",
    title: "Car journey",
    category: "car",
    quantity: 6,
    unit: "km",
    co2: 1.15,
    date: date(-2),
    note: "Weekend travel",
  },
  {
    id: "a6",
    title: "Plant-based meal",
    category: "plant",
    quantity: 2,
    unit: "meal",
    co2: 1.4,
    date: date(-3),
    note: "Home meals",
  },
  {
    id: "a7",
    title: "Home electricity",
    category: "electricity",
    quantity: 3.5,
    unit: "kWh",
    co2: 2.5,
    date: date(-4),
    note: "Daily usage",
  },
];
