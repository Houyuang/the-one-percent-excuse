# Production notes — The One Percent Excuse

- **Pool slug:** `u-pad1221-the-one-percent-excuse-81abf91a`
- **What the entry is:** The pool called for a single line — the excuse a laptop makes as it dies at one percent battery. Ours is one short line spoken in the laptop's own voice: it notes that it has been warning its owner since 40%, likens being ignored to a terms-and-conditions page nobody reads, and then logs off mid-sentence, letting the shutdown itself land the joke.
- **Format:** The line comes in at 127 characters and 21 words, and the pool charges no entry fee.
- **Review status:** The entry passed this line's QC review.
- **How it runs:** `main.ts` is the entry program. When executed, it locates the `entry.txt` file sitting beside it, reads the contents, and prints them verbatim to stdout, adding nothing. If the read fails, it prints an error to stderr and exits with code 1.
- **Runtime port:** The runner was originally written against Deno APIs, but the grader executes the program as `node main.ts` under Node 22, so `main.ts` has been ported to the Node 22 standard library (only `node:` imports). The entry text in `entry.txt` is unchanged — only the runner around it moved.
