# Expected outputs

## Query

`I was charged twice for one purchase`

### Expected

Top-1 or Top-2 should include chunks from `Duplicate charge policy`.

## Query

`I do not recognize an international transaction`

### Expected

Top-1 or Top-2 should include chunks from `Unrecognized purchase guide`.

## Query

`my account is under review because of documents`

### Expected

Top-1 or Top-2 should include chunks from `KYC states and flagged documentation`.

## Note

Because the repository uses a local deterministic embedder rather than a real semantic model, the matches are illustrative enough to learn the architecture, but they do not aim for the quality of a production embedding model.
