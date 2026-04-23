export interface ChunkingConfig {
  chunkSize: number;
  overlap: number;
}

export interface RawChunk {
  text: string;
  startChar: number;
  endChar: number;
  index: number;
}

export class CharacterChunker {
  private readonly chunkSize: number;
  private readonly overlap: number;

  constructor(config: ChunkingConfig) {
    if (config.chunkSize <= 0) {
      throw new Error("chunkSize debe ser > 0");
    }
    if (config.overlap < 0) {
      throw new Error("overlap debe ser >= 0");
    }
    if (config.overlap >= config.chunkSize) {
      throw new Error("overlap debe ser menor que chunkSize");
    }
    this.chunkSize = config.chunkSize;
    this.overlap = config.overlap;
  }

  split(text: string): RawChunk[] {
    const chunks: RawChunk[] = [];
    let start = 0;
    let index = 0;

    while (start < text.length) {
      const end = Math.min(start + this.chunkSize, text.length);
      const chunkText = text.slice(start, end).trim();

      if (chunkText.length > 0) {
        chunks.push({
          text: chunkText,
          startChar: start,
          endChar: end,
          index
        });
        index += 1;
      }

      if (end === text.length) {
        break;
      }

      start = end - this.overlap;
    }

    return chunks;
  }
}
