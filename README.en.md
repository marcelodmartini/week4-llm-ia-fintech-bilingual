# Week 4 — Retriever v1 for Fintech

## Embeddings + Chunking + Ingestion + Vector Search

This repository implements the **Week 4** deliverable from the plan: build the retrieval foundation with a **simple parser**, **configurable chunker**, **generated embeddings**, and **top-k vector search**.

Beyond the code, the repo includes theory, diagrams, fintech cases, exercises, troubleshooting, and a minimal HTTP API to test searches without depending on a framework.

---

## 1. Objective

The goal of this week is to build the retrieval foundation for future RAG stages:

- transform documents into useful chunks,
- enrich them with metadata,
- generate embeddings,
- index them into a vector store,
- retrieve the most relevant chunks for a query.

In fintech, this is useful to search reliable context across policies, operational guides, internal FAQs, fraud procedures, KYC, and collections material.

---

## 2. What this repo includes

- full theory on embeddings, similarity, chunking, overlap, metadata, and vector search,
- a runnable ingestion pipeline,
- a sample corpus oriented to fintech,
- a deterministic local embedder so everything runs without credentials,
- a simple `POST /search` API,
- tests,
- a basic GitHub CI workflow,
- cases and expected outputs.

---

## 3. Architecture

```mermaid
flowchart TD
    A[Source documents] --> B[Parser]
    B --> C[Cleaner]
    C --> D[Chunker]
    D --> E[Metadata Enricher]
    E --> F[Embedder]
    F --> G[Vector Store]

    H[User query] --> I[Query Embedder]
    I --> J[Similarity Search]
    G --> J
    J --> K[Top-k chunks]
```

Operational version of the demo:

```text
sampleDocs -> parser -> cleaner -> chunker -> metadata -> local embeddings -> in-memory vector store
query -> local embedding -> cosine similarity -> top-k + optional filters
```

---

## 4. Repository structure

```text
week4-retriever-fintech/
├─ README.md
├─ package.json
├─ tsconfig.json
├─ .gitignore
├─ .github/
│  └─ workflows/
│     └─ ci.yml
├─ docs/
│  ├─ 01-theory.md
│  ├─ 02-architecture.md
│  ├─ 03-cases-and-queries.md
│  ├─ 04-exercises.md
│  ├─ 05-troubleshooting.md
│  └─ 06-expected-outputs.md
├─ src/
│  ├─ types.ts
│  ├─ parser.ts
│  ├─ cleaner.ts
│  ├─ chunker.ts
│  ├─ embedder.ts
│  ├─ vectorStore.ts
│  ├─ ingestion.ts
│  ├─ retriever.ts
│  ├─ httpServer.ts
│  ├─ main.ts
│  └─ corpus/
│     └─ sampleDocs.ts
└─ tests/
   ├─ chunker.test.ts
   ├─ retriever.test.ts
   └─ filters.test.ts
```

---

## 5. Setup

### Requirements

- Node.js 20+
### Run CLI demo

```bash
npm run dev
```

### Start HTTP API

```bash
npm run serve
```

### Run tests

```bash
npm test
```

It does not require external dependencies: it uses Node 22 native capabilities to execute TypeScript with type stripping.

---

## 6. Demo script

The main demo indexes a sample fintech corpus and tests three queries:

- duplicate charge,
- unrecognized purchase,
- account under review due to documentation.

Typical output includes:

- number of indexed chunks,
- top results per query,
- score,
- metadata,
- quick explanation of the match.

---

## 7. HTTP API

### Endpoint

`POST /search`

### Body

```json
{
  "query": "I was charged twice for one purchase",
  "topK": 3,
  "filters": {
    "domain": "payments",
    "country": "AR"
  }
}
```

### Response

```json
{
  "query": "I was charged twice for one purchase",
  "topK": 3,
  "count": 3,
  "results": [
    {
      "chunkId": "...",
      "score": 0.82,
      "text": "A duplicate charge occurs when...",
      "metadata": {
        "documentId": "doc_payments_001",
        "documentTitle": "Duplicate charge policy",
        "domain": "payments",
        "product": "credit_card",
        "country": "AR",
        "version": "2026-04",
        "chunkIndex": 0,
        "startChar": 0,
        "endChar": 220
      }
    }
  ]
}
```

---

## 8. Concepts covered

- embeddings and semantic similarity,
- chunk size and overlap,
- metadata and corpus design,
- ingestion pipeline,
- vector search with cosine similarity,
- metadata filters,
- retrieval failure diagnosis.

---

## 9. Important trade-offs

### Small chunk

- more precision,
- less context,
- higher risk of losing meaning.

### Large chunk

- more context,
- more noise,
- worse precision.

### Low overlap

- less duplication,
- higher risk on boundaries.

### High overlap

- more continuity,
- more cost,
- more duplicated results.

---

## 10. Next steps

This repo leaves the foundation ready for Week 5:

- RAG,
- grounding,
- hybrid search,
- reranking,
- citations and stronger traceability.
