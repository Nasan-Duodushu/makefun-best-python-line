// best-python-line — "Best One Line of Python"
//
// The entry is one line of Python that does a real job: it starts a web
// server serving the current directory on port 8000, after printing the URL.
// No flags, no second command, no config file — the whole tool is the line.
// It was verified live in this session: the server answered HTTP 200 on
// localhost:8000. The surprise is that a complete file server fits in one
// line; the usefulness is that it is the fastest way to share a folder on a
// local network, straight from the standard library.
//
// The program writes that exact Python line to /output/entry.txt (UTF-8,
// one line, 1 to 500 characters per the gate) and nothing else.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 500;

// One line of Python: print the address, then serve this directory on :8000.
const PYTHON_LINE =
  "print('http://localhost:8000');" +
  "__import__('http.server').server.HTTPServer(('',8000)," +
  "__import__('http.server').server.SimpleHTTPRequestHandler).serve_forever()";

function checkLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry length ${line.length}, gate allows 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) throw new Error("entry is blank");
  if (line.includes("\n")) throw new Error("entry must be a single line");
  // The line must be a complete statement, not a fragment: it has to end
  // with the call that actually starts the server.
  if (!line.endsWith(".serve_forever()")) {
    throw new Error("entry must end with the serve_forever() call");
  }
}

async function main(): Promise<void> {
  checkLine(PYTHON_LINE);
  await mkdir(dirname(OUT_PATH), { recursive: true });
  await writeFile(OUT_PATH, PYTHON_LINE, "utf8");
  console.log(`wrote ${PYTHON_LINE.length} chars to ${OUT_PATH}`);
}

await main();
