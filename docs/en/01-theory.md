# Theory — Week 4

## 1. Embeddings

An embedding represents text as a numeric vector. The idea is that texts with similar meaning end up close in vector space.

Conceptual examples:

- "I was charged twice"
- "duplicate charge"
- "double debit"

These phrases should stay relatively close even if they use different tokens.

## 2. Similarity

To search with embeddings, vectors are compared with a metric. The most common one to start with is **cosine similarity**.

## 3. Chunking

Chunking means splitting documents into smaller, coherent parts. An ideal chunk keeps enough context without mixing different topics.

## 4. Overlap

Overlap repeats part of the content between neighboring chunks so that context is not lost at the boundaries.

## 5. Metadata

Metadata helps filter, explain, and govern retrieval. In fintech it is usually useful to keep:

- source document,
- version,
- country,
- product,
- domain,
- sensitivity,
- effective date.

## 6. Corpus design

A good corpus is not a random folder of PDFs. It has curation, versioning, deduplication, and domain partitioning.

## 7. Ingestion

Ingestion transforms documents into a searchable index:

1. parse,
2. clean,
3. chunk,
4. enrich metadata,
5. generate embeddings,
6. index.

## 8. Vector search

Vector search takes the query, generates its embedding, compares it against the index, and returns top-k results.

## 9. Typical failures

- bad chunking,
- inconsistent corpus,
- poor metadata,
- ambiguous query,
- poorly chosen top-k,
- insufficient embedding model for the domain.
