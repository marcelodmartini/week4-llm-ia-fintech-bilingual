# Practical exercises

## Monday — Embeddings and similarity

1. Run these queries:
   - I was charged twice
   - duplicate charge
   - I do not recognize a purchase
2. Compare the top-3 results.
3. Explain why two semantically close queries should retrieve similar chunks.

## Tuesday — Chunking and overlap

Try these configurations:

- chunkSize=80 overlap=0
- chunkSize=180 overlap=40
- chunkSize=320 overlap=60

Answer:

- how many chunks does each configuration generate?
- which configuration brings less noise?
- which one preserves continuity better?

## Wednesday — Metadata and corpus

Add two more documents:

- transfers not credited
- account takeover guide

Tag them with country, product, domain, and version.

## Thursday — Ingestion

Implement a function that ingests a batch of documents and leaves traceability for:

- number of documents,
- number of chunks,
- number of errors.

## Friday — Vector search

Try:

- topK=1
- topK=3
- topK=5

Analyze recall vs noise.

## Saturday — Mini project Retriever v1

Integrate:

- parser,
- cleaner,
- configurable chunker,
- metadata,
- embeddings,
- vector store,
- top-k search,
- metadata filters.
