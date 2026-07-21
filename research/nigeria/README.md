# Nigeria market source evidence

Primary source material supplied for the Nigeria DCB and VAS market implementation.

- The two CSV files are preserved unchanged as regulatory source evidence.
- `nigeria_vas_dcb_relevant_licensees.csv` is the application directory source of truth.
- `scripts/generate-nigeria-licensees.mjs` creates the public application dataset reproducibly.
- Statuses use the fixed reference date 2026-07-21: expired before the reference date, expires soon from the reference date through the next 180 days, active after that window, and unknown when the expiry is blank or unparseable.
- The public directory deliberately excludes the address field and contains no personal phone numbers or email addresses.
- The four public PNGs were recovered byte-for-byte from the four embedded images in the supplied Word report because separate PNG attachments were not accessible in the conversation filesystem.

Source: Nigerian Communications Commission individual licence list, July 2026 CSV supplied for this implementation. Inclusion is not endorsement and does not prove operator access, active billing, settlement quality, remittance capability, compliance performance, or commercial suitability.
