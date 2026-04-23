# Architecture

```mermaid
flowchart LR
    A[SourceDocument] --> B[SimpleParser]
    B --> C[TextCleaner]
    C --> D[CharacterChunker]
    D --> E[Metadata Enricher]
    E --> F[Embedder]
    F --> G[InMemoryVectorStore]

    H[User Query] --> I[Embedder]
    I --> J[RetrieverQueryService]
    G --> J
    J --> K[Top-k SearchResult]
```

## Components

### SimpleParser
Normalizes source text.

### TextCleaner
Removes superficial noise and homogenizes spaces.

### CharacterChunker
Splits text into configurable chunks with overlap.

### Embedder
Converts text into vectors. In this repository a local deterministic embedder is used so the project can run without credentials.

### InMemoryVectorStore
Stores chunks, embeddings, and metadata, and computes cosine similarity.

### RetrieverIngestionService
Orchestrates parsing, cleaning, chunking, embedding, and indexing.

### RetrieverQueryService
Generates the query embedding and returns top-k results, optionally filtered by metadata.
