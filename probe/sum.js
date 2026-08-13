export function sumRange(from, to) {
  let total = 0;
  for (let i = from; i < to; i++) {
    total += i;
  }
  return total;
}

export function average(values) {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
