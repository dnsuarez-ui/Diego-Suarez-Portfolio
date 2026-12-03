/** A FigJam board view opened in the shared EmbedModal. */
export interface FigmaEmbed {
  url: string
  /** Accessible name for the iframe. */
  title: string
}

/**
 * Builds the embeddable URL for one node of a FigJam board.
 * `boardPath` is the `<fileKey>/<file-name>` segment of the board's share link;
 * `nodeId` is its `node-id` query value (e.g. '1-48').
 */
export function figjamEmbedUrl(boardPath: string, nodeId: string): string {
  return `https://embed.figma.com/board/${boardPath}?node-id=${nodeId}&embed-host=share`
}
