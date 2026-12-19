export const QUESTION_MS = 30000;
export function secondsLeft(deadline, now = Date.now()) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
// The clock follows an absolute deadline, even after background throttling.
export function createTicker(callback) {
  let interval;
  return {
    start() {
      if (interval === undefined) interval = setInterval(callback, 200);
    },
    stop() {
      clearInterval(interval);
      interval = undefined;
    },
  };
}
