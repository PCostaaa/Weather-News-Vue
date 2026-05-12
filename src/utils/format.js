export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("pt-PT", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
