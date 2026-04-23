# Ejercicios prácticos

## Lunes — Embeddings y similitud

1. Ejecutá estas queries:
   - me cobraron dos veces
   - cargo duplicado
   - no reconozco una compra
2. Compará los top-3 resultados.
3. Explicá por qué dos queries semánticamente cercanas deberían traer chunks similares.

## Martes — Chunking y overlap

Probá estas configuraciones:

- chunkSize=80 overlap=0
- chunkSize=180 overlap=40
- chunkSize=320 overlap=60

Respondé:

- ¿cuántos chunks genera cada configuración?
- ¿qué configuración trae menos ruido?
- ¿cuál preserva mejor continuidad?

## Miércoles — Metadata y corpus

Agregá dos documentos más:

- transferencias no acreditadas
- guía de account takeover

Etiquetalos con país, producto, dominio y versión.

## Jueves — Ingestión

Implementá una función que ingiera un lote de documentos y deje trazabilidad de:

- cantidad de documentos,
- cantidad de chunks,
- cantidad de errores.

## Viernes — Vector search

Probá:

- topK=1
- topK=3
- topK=5

Analizá recall vs ruido.

## Sábado — Mini proyecto Retriever v1

Integrá:

- parser,
- cleaner,
- chunker configurable,
- metadata,
- embeddings,
- vector store,
- búsqueda top-k,
- filtros por metadata.
