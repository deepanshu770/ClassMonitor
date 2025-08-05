export function lightenColor(hex: String, amount: number) {
  'worklet';
  hex = hex.replace(/^#/, '');
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  const newR = Math.min(255, Math.floor(r + (255 - r) * (amount / 100)));
  const newG = Math.min(255, Math.floor(g + (255 - g) * (amount / 100)));
  const newB = Math.min(255, Math.floor(b + (255 - b) * (amount / 100)));

  return (
    '#' + ((1 << 24) + (newR << 16) + (newG << 8) + newB).toString(16).slice(1)
  );
}
