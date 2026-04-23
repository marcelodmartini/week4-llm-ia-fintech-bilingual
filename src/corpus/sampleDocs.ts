import type { SourceDocument } from "../types.ts";

export const sampleDocs: SourceDocument[] = [
  {
    id: "doc_payments_001",
    title: "Política de cargos duplicados",
    domain: "payments",
    product: "credit_card",
    country: "AR",
    version: "2026-04",
    content: `
Un cargo duplicado ocurre cuando el cliente visualiza dos consumos por una misma operación.
Debe distinguirse de una retención temporal, doble autorización o error de visualización.
No debe prometerse reintegro automático sin validación del estado de la transacción y del comercio.
El siguiente paso operativo es revisar el estado de la autorización, la fecha de impacto y orientar el reclamo según canal vigente.
`
  },
  {
    id: "doc_payments_002",
    title: "Transferencias no acreditadas",
    domain: "payments",
    product: "account",
    country: "AR",
    version: "2026-04",
    content: `
Una transferencia no acreditada debe analizarse considerando origen, horario, estado de procesamiento y cuentas involucradas.
No debe confirmarse pérdida de fondos sin revisar estado operativo y trazabilidad.
Si la transferencia está en procesamiento, la respuesta al cliente debe explicarlo de forma clara y sin prometer reversas automáticas.
`
  },
  {
    id: "doc_fraud_001",
    title: "Guía de consumo no reconocido",
    domain: "fraud",
    product: "credit_card",
    country: "AR",
    version: "2026-04",
    content: `
Un consumo no reconocido debe tratarse como sospecha de fraude hasta validación adicional.
Se consideran señales relevantes: compra internacional inesperada, SMS no aprobado, cambio de dispositivo y patrón atípico.
No debe afirmarse fraude confirmado sin controles adicionales.
`
  },
  {
    id: "doc_fraud_002",
    title: "Guía de account takeover sospechado",
    domain: "fraud",
    product: "account",
    country: "AR",
    version: "2026-04",
    content: `
Una sospecha de account takeover puede aparecer por cambios de credenciales, dispositivos nuevos y movimientos inusuales.
La comunicación al cliente debe ser prudente y centrada en validación, no en confirmaciones definitivas.
`
  },
  {
    id: "doc_kyc_001",
    title: "Estados KYC y documentación observada",
    domain: "kyc",
    product: "account",
    country: "AR",
    version: "2026-04",
    content: `
Una cuenta puede quedar en revisión por documentación vencida, imagen ilegible o inconsistencia de datos.
El mensaje al cliente debe explicar el motivo general sin exponer lógica antifraude interna.
Si el documento fue rechazado, debe indicarse el próximo paso y el canal correcto para reenviar información.
`
  },
  {
    id: "doc_collections_001",
    title: "Explicación segura de mora y deuda",
    domain: "collections",
    product: "loan",
    country: "AR",
    version: "2026-04",
    content: `
Ante consultas de deuda o mora, debe explicarse el estado general y el próximo paso sin prometer planes no confirmados.
La comunicación debe ser clara, respetuosa y sin presión indebida.
`
  }
];
