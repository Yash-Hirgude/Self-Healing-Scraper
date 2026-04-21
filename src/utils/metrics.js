const metrics = {
    google: { success: 0, failure: 0, totalTime: 0, calls: 0 },
    duckduckgo: { success: 0, failure: 0, totalTime: 0, calls: 0 },
    serper: { success: 0, failure: 0, totalTime: 0, calls: 0 }
};

const costMap = {
    google: 1,
    duckduckgo: 1,
    serper: 5   // expensive
  };

export function recordMetric(name, success, time) {
    const m = metrics[name];

    m.calls += 1;
    m.totalTime += time;

    if (success) {
        m.success += 1;
    } else {
        m.failure += 1;
    }
}

export function getAvgTime(name) {
    const m = metrics[name];
    if (m.calls === 0) return Infinity;
    return m.totalTime / m.calls;
  }

  export function getScore(name) {
    const successRate = getSuccessRate(name);
    const avgTime = getAvgTime(name);
    const cost = costMap[name];
  
    const timeScore = avgTime === 0 ? 1 : 1 / avgTime;
    const costScore = 1 / cost;
  
    return (0.5 * successRate) + (0.3 * timeScore) + (0.2 * costScore);
  }

  export function getMetrics() {
    const result = {};
  
    for (const key in metrics) {
      const m = metrics[key];
  
      result[key] = {
        successRate: m.calls ? (m.success / m.calls).toFixed(2) : 0,
        avgTime: m.calls ? (m.totalTime / m.calls).toFixed(2) : 0,
        calls: m.calls
      };
    }
  
    return result;
  }

export function getSuccessRate(name) {
    const m = metrics[name];
    if (m.calls === 0) return 0;
    return m.success / m.calls;
}