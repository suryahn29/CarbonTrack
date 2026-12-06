export const compact = (n: number | string): string =>
  Number(n || 0).toFixed(1);

export const dateLabel = (date: string): string =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

export const titleCase = (value = ""): string =>
  value.charAt(0).toUpperCase() + value.slice(1);
