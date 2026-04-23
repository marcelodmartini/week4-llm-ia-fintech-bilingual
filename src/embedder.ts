export interface Embedder {
  embed(text: string): Promise<number[]>;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function tokenize(text: string): string[] {
  const cleaned = normalize(text).replace(/[^a-z0-9ñ\s]/g, " ");
  const base = cleaned.split(/\s+/).filter(Boolean);

  const expanded: string[] = [];
  for (const token of base) {
    expanded.push(token);

    if (["duplicado", "duplicada", "duplicados"].includes(token)) {
      expanded.push("doble", "dos", "cobro");
    }
    if (["fraude", "fraudulento", "fraudulenta"].includes(token)) {
      expanded.push("no", "reconozco", "sospecha");
    }
    if (["revision", "revison", "revisión"].includes(token)) {
      expanded.push("documentos", "validacion");
    }
    if (["consumo"].includes(token)) {
      expanded.push("compra");
    }
    if (["cobro", "debito"].includes(token)) {
      expanded.push("cargo");
    }
  }

  return expanded;
}

export class LocalHashEmbedder implements Embedder {
  private readonly dimensions: number;

  constructor(dimensions = 192) {
    this.dimensions = dimensions;
  }

  async embed(text: string): Promise<number[]> {
    const vec = new Array(this.dimensions).fill(0);
    const tokens = tokenize(text);

    for (const token of tokens) {
      let hash = 0;
      for (let i = 0; i < token.length; i++) {
        hash = (hash * 31 + token.charCodeAt(i)) >>> 0;
      }
      const idx = hash % this.dimensions;
      vec[idx] += 1;
    }

    const norm = Math.sqrt(vec.reduce((acc, value) => acc + value * value, 0)) || 1;
    return vec.map((value) => value / norm);
  }
}
