import type { Embedder } from "./embedder.ts";
import type { SearchFilters } from "./types.ts";
import { InMemoryVectorStore } from "./vectorStore.ts";

export class RetrieverQueryService {
  private readonly embedder: Embedder;
  private readonly store: InMemoryVectorStore;

  constructor(params: { embedder: Embedder; store: InMemoryVectorStore }) {
    this.embedder = params.embedder;
    this.store = params.store;
  }

  async search(query: string, topK = 3, filters?: SearchFilters) {
    const queryEmbedding = await this.embedder.embed(query);
    return this.store.search(queryEmbedding, topK, filters);
  }
}
