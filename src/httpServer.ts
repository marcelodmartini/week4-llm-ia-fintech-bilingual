import { createServer } from "node:http";
import { CharacterChunker } from "./chunker.ts";
import { TextCleaner } from "./cleaner.ts";
import { LocalHashEmbedder } from "./embedder.ts";
import { RetrieverIngestionService } from "./ingestion.ts";
import { SimpleParser } from "./parser.ts";
import { RetrieverQueryService } from "./retriever.ts";
import { sampleDocs } from "./corpus/sampleDocs.ts";
import { InMemoryVectorStore } from "./vectorStore.ts";

async function bootstrap() {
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
  await ingestion.ingestDocuments(sampleDocs);

  const retriever = new RetrieverQueryService({ embedder, store });

  const server = createServer(async (req, res) => {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, indexedChunks: store.size() }));
      return;
    }

    if (req.method === "POST" && req.url === "/search") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk.toString();
      });
      req.on("end", async () => {
        try {
          const parsed = JSON.parse(body || "{}");
          const query = String(parsed.query || "").trim();
          const topK = Number(parsed.topK || 3);
          const filters = parsed.filters;

          if (!query) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "query es obligatoria" }));
            return;
          }

          const results = await retriever.search(query, topK, filters);
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ query, topK, count: results.length, results }, null, 2));
        } catch (error) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: String(error) }));
        }
      });
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "not found" }));
  });

  const port = 3004;
  server.listen(port, () => {
    console.log(`Retriever API escuchando en http://localhost:${port}`);
  });
}

bootstrap().catch(console.error);
