export function diagnostic(code, severity, message, hint, { block = null, line = null, column = null } = {}) {
  return { code, severity, block, line, column, message, hint };
}
