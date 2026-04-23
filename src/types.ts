export interface SourceDocument {
  id: string;
  title: string;
  content: string;
  domain: "payments" | "fraud" | "kyc" | "collections";
  product: "credit_card" | "wallet" | "account" | "loan";
  country: "AR" | "MX" | "BR";
  version: string;
}

export interface ChunkMetadata {
  documentId: string;
  documentTitle: string;
  domain: SourceDocument["domain"];
  product: SourceDocument["product"];
  country: SourceDocument["country"];
  version: string;
  chunkIndex: number;
  startChar: number;
  endChar: number;
}

export interface ChunkRecord {
  id: string;
  text: string;
  metadata: ChunkMetadata;
  embedding: number[];
}

export interface SearchFilters {
  domain?: SourceDocument["domain"];
  product?: SourceDocument["product"];
  country?: SourceDocument["country"];
}

export interface SearchResult {
  chunkId: string;
  score: number;
  text: string;
  metadata: ChunkMetadata;
}
