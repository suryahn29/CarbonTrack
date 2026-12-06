import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { initialActivities } from "../data/seed";
import { calculateActivity } from "../data/emissions";
import type { ActivityItem, NewActivity, Theme } from "../types";

interface AppContextValue {
  activities: ActivityItem[];
  total: number;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  goal: number;
  updateGoal: (value: number | string) => void;
  addActivity: (activity: NewActivity) => void;
  removeActivity: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const read = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<ActivityItem[]>(() =>
    read("ct-activities", initialActivities),
  );
  const [theme, setTheme] = useState<Theme>(() =>
    read<Theme>("ct-theme", "light"),
  );
  const [goal, setGoal] = useState<number>(() => read("ct-goal", 120));

  useEffect(
    () => localStorage.setItem("ct-activities", JSON.stringify(activities)),
    [activities],
  );
  useEffect(() => {
    localStorage.setItem("ct-theme", JSON.stringify(theme));
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(
    () => localStorage.setItem("ct-goal", JSON.stringify(goal)),
    [goal],
  );

  const total = useMemo(
    () => activities.reduce((sum, item) => sum + Number(item.co2 || 0), 0),
    [activities],
  );

  const addActivity = (activity: NewActivity) => {
    const co2 = calculateActivity(
      activity.category,
      activity.quantity,
      activity.unit,
    );
    const newItem: ActivityItem = {
      ...activity,
      id: crypto.randomUUID(),
      co2,
      date: activity.date || new Date().toISOString().slice(0, 10),
    };
    setActivities((prev) => [newItem, ...prev]);
  };

  const removeActivity = (id: string) =>
    setActivities((prev) => prev.filter((item) => item.id !== id));
  const updateGoal = (value: number | string) =>
    setGoal(Math.max(10, Number(value) || 120));

  return (
    <AppContext.Provider
      value={{
        activities,
        total,
        theme,
        setTheme,
        goal,
        updateGoal,
        addActivity,
        removeActivity,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};
