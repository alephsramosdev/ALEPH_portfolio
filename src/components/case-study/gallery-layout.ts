/**
 * Ordem das células da galeria "Do projeto" (repete a cada 6 imagens):
 * largo · par de retratos · faixa · dupla 7 + 5. Módulo comum (servidor e
 * cliente): o layout é decidido na renderização da página.
 */
export type GalleryCell = "largo" | "retrato" | "faixa" | "dupla-a" | "dupla-b";

const PATTERN: GalleryCell[] = ["largo", "retrato", "retrato", "faixa", "dupla-a", "dupla-b"];

/** Célula de cada imagem; a primeira de um par que ficou sozinha no fim vira "largo". */
export function galleryCell(index: number, total: number): GalleryCell {
  const cell = PATTERN[index % PATTERN.length];
  const opensPair = cell === "dupla-a" || (cell === "retrato" && index % PATTERN.length === 1);
  return opensPair && index === total - 1 ? "largo" : cell;
}
