const whole = new Intl.NumberFormat("en-KE", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const money = new Intl.NumberFormat("en-KE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const litres = new Intl.NumberFormat("en-KE", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatKes(value: number) {
  const formatted = Number.isInteger(value) ? whole.format(value) : money.format(value);
  return `KES ${formatted}`;
}

export function formatLitres(value: number) {
  return `${litres.format(value)} litres`;
}
