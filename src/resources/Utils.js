export function formatTimeDuration(timeYears, timeMonths) {
  if (timeYears < 1) {
    return "";
  }

  return `| ${timeYears} ${timeYears === 1 ? "year" : "years"}`;
}