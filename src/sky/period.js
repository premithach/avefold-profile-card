export function period(hour = new Date().getHours()) {
  return hour < 6 || hour >= 19
    ? "Night"
    : hour < 8
      ? "Sunrise"
      : hour < 17
        ? "Daylight"
        : "Sunset";
}
