# Semana 4 — Retriever v1 para Fintech

## Embeddings + Chunking + Ingestion + Vector Search

Este repo implementa el entregable de la **Semana 4** del plan: construir la base de retrieval con un **parser simple**, **chunker configurable**, **embeddings generados** y **top-k vector search**.

Además del código, el repo incluye teoría, diagramas, casos fintech, ejercicios, troubleshooting y una API HTTP mínima para probar búsquedas sin depender de un framework.

---

## 1. Objetivo

El objetivo de esta semana es construir la base de retrieval para futuras etapas de RAG:

- transformar documentos en chunks útiles,
- enriquecerlos con metadata,
- generar embeddings,
- indexarlos en un vector store,
- recuperar los chunks más relevantes para una consulta.

En fintech esto sirve para buscar contexto confiable en políticas, guías operativas, FAQs internas, procedimientos de fraude, KYC y cobranzas.

---

## 2. Qué trae este repo

- teoría completa de embeddings, similitud, chunking, overlap, metadata y vector search,
- pipeline de ingestión runnable,
- corpus de ejemplo orientado a fintech,
- embedder local deterministic para correr sin credenciales,
- API simple `POST /search`,
- tests,
- workflow básico de CI para GitHub,
- casos y outputs esperados.

---

## 3. Arquitectura

```mermaid
flowchart TD
    A[Documentos fuente] --> B[Parser]
    B --> C[Cleaner]
    C --> D[Chunker]
    D --> E[Metadata Enricher]
    E --> F[Embedder]
    F --> G[Vector Store]

    H[Consulta usuario] --> I[Query Embedder]
    I --> J[Similarity Search]
    G --> J
    J --> K[Top-k chunks]
```

Versión operativa de la demo:

```text
sampleDocs -> parser -> cleaner -> chunker -> metadata -> local embeddings -> in-memory vector store
query -> local embedding -> cosine similarity -> top-k + filters opcionales
```

---

## 4. Estructura del repo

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

### Requisitos

- Node.js 20+
### Ejecutar demo CLI

```bash
npm run dev
```

### Levantar API HTTP

```bash
npm run serve
```

### Ejecutar tests

```bash
npm test
```

No requiere dependencias externas: usa las capacidades nativas de Node 22 para ejecutar TypeScript con type stripping.

---

## 6. Script de demo

La demo principal indexa un corpus fintech de ejemplo y prueba tres consultas:

- cargo duplicado,
- consumo no reconocido,
- cuenta en revisión por documentación.

Salida típica:

- cantidad de chunks indexados,
- top resultados por consulta,
- score,
- metadata,
- explicación rápida del match.

---

## 7. API HTTP

### Endpoint

`POST /search`

### Body

```json
{
  "query": "me cobraron dos veces una compra",
  "topK": 3,
  "filters": {
    "domain": "payments",
    "country": "AR"
  }
}
```

### Respuesta

```json
{
  "query": "me cobraron dos veces una compra",
  "topK": 3,
  "count": 3,
  "results": [
    {
      "chunkId": "...",
      "score": 0.82,
      "text": "Un cargo duplicado ocurre cuando...",
      "metadata": {
        "documentId": "doc_payments_001",
        "documentTitle": "Política de cargos duplicados",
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

## 8. Conceptos que cubre

- embeddings y similitud semántica,
- chunk size y overlap,
- metadata y diseño de corpus,
- pipeline de ingestión,
- vector search con cosine similarity,
- filtros por metadata,
- diagnóstico de fallas de retrieval.

---

## 9. Trade-offs importantes

### Chunk chico

- más precisión,
- menos contexto,
- riesgo de perder sentido.

### Chunk grande

- más contexto,
- más ruido,
- peor precisión.

### Overlap bajo

- menos duplicación,
- mayor riesgo en bordes.

### Overlap alto

- más continuidad,
- más costo,
- más duplicación de resultados.

---

## 10. Próximos pasos

Este repo deja lista la base para la Semana 5:

- RAG,
- grounding,
- hybrid search,
- reranking,
- citas y trazabilidad más fuerte.
