import { CharacterChunker } from "./chunker.ts";
import { TextCleaner } from "./cleaner.ts";
import { LocalHashEmbedder } from "./embedder.ts";
import { RetrieverIngestionService } from "./ingestion.ts";
import { SimpleParser } from "./parser.ts";
import { RetrieverQueryService } from "./retriever.ts";
import { sampleDocs } from "./corpus/sampleDocs.ts";
import { InMemoryVectorStore } from "./vectorStore.ts";

async function main() {
  const parser = new SimpleParser();
  const cleaner = new TextCleaner();
  const chunker = new CharacterChunker({ chunkSize: 220, overlap: 50 });
  const embedder = new LocalHashEmbedder(192);
  const store = new InMemoryVectorStore();

  const ingestion = new RetrieverIngestionService({
    parser,
    cleaner,
    chunker,
    embedder,
    store
  });

  const report = await ingestion.ingestDocuments(sampleDocs);
  console.log("INGESTION REPORT", report);
  console.log("INDEXED CHUNKS", store.size());

  const retriever = new RetrieverQueryService({ embedder, store });

  const scenarios = [
    {
      query: "me cobraron dos veces la misma compra",
      topK: 3,
      filters: { domain: "payments" as const, country: "AR" as const }
    },
    {
      query: "no reconozco una compra internacional y me llegó un sms que no aprobé",
      topK: 3,
      filters: { domain: "fraud" as const }
    },
    {
      query: "subí mis documentos y la cuenta sigue en revisión",
      topK: 3,
      filters: { domain: "kyc" as const }
    }
  ];

  for (const scenario of scenarios) {
    const results = await retriever.search(scenario.query, scenario.topK, scenario.filters);
    console.log("\nQUERY", scenario.query);
    for (const result of results) {
      console.log({
        score: Number(result.score.toFixed(4)),
        title: result.metadata.documentTitle,
        domain: result.metadata.domain,
        product: result.metadata.product,
        country: result.metadata.country,
        chunkIndex: result.metadata.chunkIndex,
        preview: result.text.slice(0, 180)
      });
    }
  }
}

main().catch(console.error);
