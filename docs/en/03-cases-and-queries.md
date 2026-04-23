# Fintech cases and suggested queries

## Case 1 — Duplicate charge

Suggested queries:

- I was charged twice for one purchase
- I have a double debit in a supermarket
- I don't know if it was a duplicate charge or a temporary hold

Expected result:
- chunks from the `payments` domain
- duplicate-charge policy

## Case 2 — Fraud

Suggested queries:

- I do not recognize an international purchase
- I received an SMS and did not approve the charge
- I suspect a fraudulent purchase

Expected result:
- chunks from the `fraud` domain
- operational signals for an unrecognized purchase

## Case 3 — KYC

Suggested queries:

- my account is still under review
- I uploaded the document and I am not getting validated
- my documentation was flagged

Expected result:
- chunks from the `kyc` domain
- review causes and the safe way to explain them
