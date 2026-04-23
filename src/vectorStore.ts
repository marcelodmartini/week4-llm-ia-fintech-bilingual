import type { ChunkRecord, SearchFilters, SearchResult } from "./types.ts";

function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  const denom = Math.sqrt(normA) * Math.sqrt(normB) || 1;
  return dot / denom;
}

function matchesFilters(record: ChunkRecord, filters?: SearchFilters): boolean {
  if (!filters) return true;
  if (filters.domain && record.metadata.domain !== filters.domain) return false;
  if (filters.product && record.metadata.product !== filters.product) return false;
  if (filters.country && record.metadata.country !== filters.country) return false;
  return true;
}

export class InMemoryVectorStore {
  private records: ChunkRecord[] = [];

  add(record: ChunkRecord): void {
    this.records.push(record);
  }

  addMany(records: ChunkRecord[]): void {
    for (const record of records) this.add(record);
  }

  search(queryEmbedding: number[], topK = 3, filters?: SearchFilters): SearchResult[] {
    return this.records
      .filter((record) => matchesFilters(record, filters))
      .map((record) => ({
        chunkId: record.id,
        score: cosineSimilarity(queryEmbedding, record.embedding),
        text: record.text,
        metadata: record.metadata
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }

  size(): number {
    return this.records.length;
  }

  all(): ChunkRecord[] {
    return [...this.records];
  }
}
