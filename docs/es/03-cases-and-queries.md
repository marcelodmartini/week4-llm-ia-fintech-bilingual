# Casos fintech y queries sugeridas

## Caso 1 — Cargo duplicado

Querys sugeridas:

- me cobraron dos veces una compra
- tengo un doble débito en supermercado
- no sé si fue cargo duplicado o retención temporal

Resultado esperado:
- chunks del dominio `payments`
- política de cargos duplicados

## Caso 2 — Fraude

Querys sugeridas:

- no reconozco una compra internacional
- recibí un sms y no aprobé el consumo
- sospecho un consumo fraudulento

Resultado esperado:
- chunks del dominio `fraud`
- señales operativas de consumo no reconocido

## Caso 3 — KYC

Querys sugeridas:

- mi cuenta sigue en revisión
- subí el documento y no me validan
- tengo documentación observada

Resultado esperado:
- chunks del dominio `kyc`
- causas de revisión y forma segura de explicarlo
