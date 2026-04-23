# Outputs esperados

## Query

`me cobraron dos veces una compra`

### Esperado

Top-1 o Top-2 debería incluir chunks de `Política de cargos duplicados`.

## Query

`no reconozco un consumo internacional`

### Esperado

Top-1 o Top-2 debería incluir chunks de `Guía de consumo no reconocido`.

## Query

`mi cuenta está en revisión por documentos`

### Esperado

Top-1 o Top-2 debería incluir chunks de `Estados KYC y documentación observada`.

## Nota

Como el repo usa un embedder local deterministic y no un modelo semántico real, los matches son suficientemente ilustrativos para aprender arquitectura, pero no pretenden tener la calidad de un embedding model productivo.
