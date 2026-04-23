# Teoría — Semana 4

## 1. Embeddings

Un embedding representa texto como un vector numérico. La idea es que textos con significado parecido queden cercanos en el espacio vectorial.

Ejemplos conceptuales:

- "me cobraron dos veces"
- "cargo duplicado"
- "doble débito"

Estas frases deberían quedar relativamente cerca aunque usen tokens distintos.

## 2. Similitud

Para buscar por embeddings se comparan vectores con una métrica. La más usada para empezar es **cosine similarity**.

## 3. Chunking

Chunking es dividir documentos en partes más chicas y coherentes. Un chunk ideal conserva suficiente contexto sin mezclar temas distintos.

## 4. Overlap

Overlap repite parte del contenido entre chunks vecinos para reducir pérdida de contexto en los bordes.

## 5. Metadata

La metadata sirve para filtrar, explicar y gobernar retrieval. En fintech suele convenir guardar:

- documento origen,
- versión,
- país,
- producto,
- dominio,
- sensibilidad,
- fecha de vigencia.

## 6. Diseño de corpus

Un corpus bueno no es una carpeta de PDFs al azar. Tiene curación, versionado, deduplicación y partición por dominio.

## 7. Ingestion

La ingestión transforma documentos en un índice consultable:

1. parsear,
2. limpiar,
3. chunkear,
4. enriquecer metadata,
5. generar embeddings,
6. indexar.

## 8. Vector search

La búsqueda vectorial toma la query, genera su embedding, compara contra el índice y devuelve top-k resultados.

## 9. Fallas típicas

- chunking malo,
- corpus inconsistente,
- metadata pobre,
- query ambigua,
- top-k mal elegido,
- embedding model insuficiente para el dominio.
