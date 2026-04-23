import test from "node:test";
import assert from "node:assert/strict";
import { CharacterChunker } from "../src/chunker.ts";

test("CharacterChunker genera varios chunks y respeta overlap", () => {
  const chunker = new CharacterChunker({ chunkSize: 10, overlap: 2 });
  const chunks = chunker.split("abcdefghij1234567890");

  assert.equal(chunks.length, 3);
  assert.equal(chunks[0]?.startChar, 0);
  assert.equal(chunks[1]?.startChar, 8);
  assert.equal(chunks[2]?.startChar, 16);
});
