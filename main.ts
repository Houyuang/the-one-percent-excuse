// "The one-percent excuse" — entry runner for the make.fun pool.
//
// Behaviour is deliberately minimal: the program finds the entry text
// stored beside this script, reads it, and writes those bytes straight
// to stdout without decoration. If the read fails for any reason, it
// reports the problem on stderr and exits with a non-zero status.
//
// Target runtime: Node 22, standard library only — no Deno APIs,
// no third-party packages, and nothing beyond the `node:` builtins.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import process from "node:process";

/**
 * Absolute path of the entry file. It always sits in the same directory
 * as this script, so we anchor the lookup to this module's own URL
 * rather than to whatever directory the caller happens to run from.
 */
function pathToEntry(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "entry.txt");
}

/** Read the entry text; on failure, explain and terminate with code 1. */
async function readEntry(): Promise<string> {
  try {
    return await readFile(pathToEntry(), { encoding: "utf8" });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    console.error(`error: unable to read entry.txt (${detail})`);
    process.exit(1);
  }
}

const text = await readEntry();
process.stdout.write(text);
