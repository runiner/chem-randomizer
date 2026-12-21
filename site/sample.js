export function sample(center, distance, random = Math.random) {
  // Считаем в тысячных, чтобы крайние значения были равновероятны с остальными.
  return Array.from({ length: 3 }, () => {
    const value = center - distance + Math.floor(random() * (2 * distance + 1));
    return { text: (value / 1000).toFixed(3), warning: value < 0 || value > 14000 };
  });
}
