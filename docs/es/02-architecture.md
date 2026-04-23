# Arquitectura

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

## Componentes

### SimpleParser
Normaliza el texto de origen.

### TextCleaner
Remueve ruido superficial y homogeniza espacios.

### CharacterChunker
Divide el texto en chunks configurables con overlap.

### Embedder
Convierte texto a vectores. En este repo se usa un embedder local deterministic para poder ejecutar sin credenciales.

### InMemoryVectorStore
Guarda chunks, embeddings y metadata, y calcula cosine similarity.

### RetrieverIngestionService
Orquesta parseo, limpieza, chunking, embedding e indexación.

### RetrieverQueryService
Genera el embedding de la consulta y devuelve top-k resultados, opcionalmente filtrados por metadata.
