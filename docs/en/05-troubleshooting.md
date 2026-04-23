# Retrieval troubleshooting

## Symptom: it brings irrelevant chunks

Possible causes:
- chunk too large,
- insufficient metadata,
- top-k too high,
- corpus too mixed.

## Symptom: it does not find a policy that exists

Possible causes:
- chunking split the idea,
- query too short,
- document was parsed incorrectly,
- lack of overlap,
- local embedding is too weak.

## Symptom: it mixes countries or products

Possible causes:
- missing metadata filters,
- corpus is not segmented,
- `country` or `product` are not used during search.

## Symptom: it brings many nearly identical chunks

Possible causes:
- overlap too high,
- duplicated content,
- lack of deduplication.
