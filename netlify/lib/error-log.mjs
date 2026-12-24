// 24 Dec 2026 (panel round 1, Watcher R): the request handler's error line. It records only the error class, a code
// that looks like a protocol or system code, and the route. Never the message, the stack, the input or the answer,
// because an error message can quote what the caller sent. A logging failure never changes the response.
export function logError(error, route) {
  try {
    const name = typeof error?.name === "string" && /^[A-Za-z]{1,40}$/.test(error.name) ? error.name : "Error";
    const raw = error?.code;
    const code = Number.isInteger(raw) || (typeof raw === "string" && /^[A-Z0-9_]{1,40}$/.test(raw)) ? raw : undefined;
    console.error("helix-mcp error " + JSON.stringify({ class: name, code, route }));
  } catch {
    // Diagnostics must never affect the response.
  }
}
