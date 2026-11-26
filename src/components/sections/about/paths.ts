/** Estrela de 4 pontas (de uma caixa 24×24), na posição e no tamanho pedidos. */
export function starPath(x: number, y: number, size: number) {
  const scale = size / 24;
  const p = (px: number, py: number) =>
    `${(x + px * scale).toFixed(2)} ${(y + py * scale).toFixed(2)}`;
  return (
    `M${p(12, 0)}C${p(12.9, 8.2)} ${p(15.8, 11.1)} ${p(24, 12)}` +
    `C${p(15.8, 12.9)} ${p(12.9, 15.8)} ${p(12, 24)}` +
    `C${p(11.1, 15.8)} ${p(8.2, 12.9)} ${p(0, 12)}` +
    `C${p(8.2, 11.1)} ${p(11.1, 8.2)} ${p(12, 0)}Z`
  );
}
