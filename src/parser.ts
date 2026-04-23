import type { SourceDocument } from "./types.ts";

export class SimpleParser {
  parse(doc: SourceDocument): string {
    return doc.content
      .replace(/\r/g, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
}
