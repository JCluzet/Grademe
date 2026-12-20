const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

export function remainingCooldown(until: string | null, nowMs: number): number {
  return until ? Math.max(0, Date.parse(until) - nowMs) : 0;
}

export function cooldownMessage(msRemaining: number): string {
  const totalSeconds = Math.ceil(msRemaining / MS_PER_SECOND);
  if (totalSeconds <= 0) return "";
  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  const wait = [
    minutes > 0 && `${String(minutes)} minute${minutes === 1 ? "" : "s"}`,
    seconds > 0 && `${String(seconds)} second${seconds === 1 ? "" : "s"}`,
  ].filter(Boolean).join(" and ");
  return `You can grade again in ${wait}.`;
}
