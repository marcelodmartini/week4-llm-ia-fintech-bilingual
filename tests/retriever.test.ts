import test from "node:test";
import assert from "node:assert/strict";
import { CharacterChunker } from "../src/chunker.ts";
import { TextCleaner } from "../src/cleaner.ts";
import { LocalHashEmbedder } from "../src/embedder.ts";
import { RetrieverIngestionService } from "../src/ingestion.ts";
import { SimpleParser } from "../src/parser.ts";
import { RetrieverQueryService } from "../src/retriever.ts";
import { sampleDocs } from "../src/corpus/sampleDocs.ts";
import { InMemoryVectorStore } from "../src/vectorStore.ts";

test("Retriever devuelve pagos para query de cargo duplicado", async () => {
  const parser = new SimpleParser();
  const cleaner = new TextCleaner();
  const chunker = new CharacterChunker({ chunkSize: 220, overlap: 50 });
  const embedder = new LocalHashEmbedder(192);
  const store = new InMemoryVectorStore();

  const ingestion = new RetrieverIngestionService({ parser, cleaner, chunker, embedder, store });
  await ingestion.ingestDocuments(sampleDocs);

  const retriever = new RetrieverQueryService({ embedder, store });
  const results = await retriever.search("me cobraron dos veces una compra", 3, {
    domain: "payments",
    country: "AR"
  });

  assert.ok(results.length > 0);
  assert.equal(results[0]?.metadata.domain, "payments");
  assert.match(results[0]?.metadata.documentTitle ?? "", /duplicados|transferencias/i);
});
