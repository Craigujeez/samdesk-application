const input = `
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9
`;

function countSafeReports(data) {
  const reports = data.trim().split('\n');
  
  const isSafe = (levels) => {
    const diffs = [];
    for (let i = 0; i < levels.length - 1; i++) {
      diffs.push(levels[i + 1] - levels[i]);
    }

    const withinRange = diffs.every(d => Math.abs(d) >= 1 && Math.abs(d) <= 3);
    if (!withinRange) return false;

    const allIncreasing = diffs.every(d => d > 0);
    const allDecreasing = diffs.every(d => d < 0);

    return allIncreasing || allDecreasing;
  };

  return reports.filter(line => {
    const levels = line.split(/\s+/).map(Number);
    return isSafe(levels);
  }).length;
}

console.log(`Number of safe reports: ${countSafeReports(input)}`);