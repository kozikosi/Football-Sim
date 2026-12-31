# TRANSPORT MANIFEST — 2026-11-30 (generated at the PARTIAL bytes)
- `SHA256SUMS-2026-11-30-close.txt` (tree root): the transport list for this sitting's zip — every file except itself and node_modules (the receipts layer INCLUDED: the Verifier needs them). It is a transport sidecar: regen-manifest and verify-package skip it by name (the named rule), and it is NOT part of the seal.
- `SHA256SUMS-2026-11-25.txt` (839 lines): PRIOR-SITTING HISTORY — stale at these bytes, kept verbatim as provenance; never cite it as this tree's transport.
- The zip sha256 + the SHA-list sha256 are reported OUT-OF-BAND in the sitting response (the list cannot hash itself; the manifest inside the zip cannot carry the zip's own hash — circularity).
