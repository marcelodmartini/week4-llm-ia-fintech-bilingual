import { randomUUID } from "node:crypto";
import type { SourceDocument } from "./types.ts";
import { CharacterChunker } from "./chunker.ts";
import { TextCleaner } from "./cleaner.ts";
import type { Embedder } from "./embedder.ts";
import { SimpleParser } from "./parser.ts";

import { InMemoryVectorStore } from "./vectorStore.ts";

export interface IngestionReport {
  documentsProcessed: number;
  chunksCreated: number;
}

export class RetrieverIngestionService {
  private readonly parser: SimpleParser;
  private readonly cleaner: TextCleaner;
  private readonly chunker: CharacterChunker;
  private readonly embedder: Embedder;
  private readonly store: InMemoryVectorStore;

  constructor(params: {
    parser: SimpleParser;
    cleaner: TextCleaner;
    chunker: CharacterChunker;
    embedder: Embedder;
    store: InMemoryVectorStore;
  }) {
    this.parser = params.parser;
    this.cleaner = params.cleaner;
    this.chunker = params.chunker;
    this.embedder = params.embedder;
    this.store = params.store;
  }

  async ingestDocument(doc: SourceDocument): Promise<number> {
    const parsed = this.parser.parse(doc);
    const cleaned = this.cleaner.clean(parsed);
    const rawChunks = this.chunker.split(cleaned);

    for (const chunk of rawChunks) {
      const embedding = await this.embedder.embed(chunk.text);
      this.store.add({
        id: randomUUID(),
        text: chunk.text,
        embedding,
        metadata: {
          documentId: doc.id,
          documentTitle: doc.title,
          domain: doc.domain,
          product: doc.product,
          country: doc.country,
          version: doc.version,
          chunkIndex: chunk.index,
          startChar: chunk.startChar,
          endChar: chunk.endChar
        }
      });
    }

    return rawChunks.length;
  }

  async ingestDocuments(docs: SourceDocument[]): Promise<IngestionReport> {
    let chunksCreated = 0;
    for (const doc of docs) {
      chunksCreated += await this.ingestDocument(doc);
    }

    return {
      documentsProcessed: docs.length,
      chunksCreated
    };
  }
}
