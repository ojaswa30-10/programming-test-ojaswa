function generateCustomSeries(a) {
  let series = [];

  if (a % 2 === 0) {
    a = a - 1;
  }

  for (let i = 0; i < a; i++) {
    series.push(2 * i + 1);
  }

  return series;
}