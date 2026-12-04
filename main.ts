// The one-percent excuse — make.fun entry program.
// Reads the entry text stored alongside this file and echoes it
// to stdout exactly as written, with nothing added.

import { dirname, fromFileUrl, join } from "jsr:@std/path@1";

/** Resolve the path of entry.txt, which lives next to this script. */
function entryFilePath(): string {
  const scriptDir = dirname(fromFileUrl(import.meta.url));
  return join(scriptDir, "entry.txt");
}

/** Load the entry text, or report the problem and exit non-zero. */
async function loadEntryText(): Promise<string> {
  try {
    return await Deno.readTextFile(entryFilePath());
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    console.error(`error: could not read entry.txt (${reason})`);
    Deno.exit(1);
  }
}

const entryText = await loadEntryText();
await Deno.stdout.write(new TextEncoder().encode(entryText));
