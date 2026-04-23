# Troubleshooting de retrieval

## Síntoma: trae chunks irrelevantes

Posibles causas:
- chunk demasiado grande,
- metadata insuficiente,
- top-k muy alto,
- corpus demasiado mezclado.

## Síntoma: no encuentra una política que sí existe

Posibles causas:
- chunking partió la idea,
- query demasiado corta,
- documento mal parseado,
- falta de overlap,
- embedding local insuficiente.

## Síntoma: mezcla países o productos

Posibles causas:
- faltan filtros por metadata,
- corpus no está segmentado,
- no se usa `country` o `product` al buscar.

## Síntoma: trae muchos chunks casi idénticos

Posibles causas:
- overlap muy alto,
- contenido duplicado,
- falta de deduplicación.
