export function calculateRetryDelay(policy: any, attempt: number): number {
    if (!policy) return Math.min(60000, 1000 * Math.pow(2, attempt)); // default exponential

    const base = policy.baseDelayMs || 1000;
    const max = policy.maxDelayMs || 60000;

    let delay: number;
    switch (policy.strategy) {
      case 'Fixed':
        delay = base;
        break;
      case 'Linear':
        delay = base * (attempt + 1);
        break;
      case 'ExponentialBackoff':
      default:
        delay = base * Math.pow(2, attempt);
        if (policy.jitter) delay *= 0.8 + Math.random() * 0.4; // ±20% jitter
        break;
    }

    return Math.min(delay, max);
  }
