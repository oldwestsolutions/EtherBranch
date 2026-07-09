import pc from 'picocolors';

export const ui = {
  brand: (s: string) => pc.bold(pc.green(s)),
  success: (s: string) => `${pc.green('✔')} ${s}`,
  warn: (s: string) => `${pc.yellow('⚠')} ${s}`,
  error: (s: string) => `${pc.red('✖')} ${s}`,
  info: (s: string) => `${pc.cyan('ℹ')} ${s}`,
  dim: (s: string) => pc.dim(s),
  bold: (s: string) => pc.bold(s),
};

export function printError(error: unknown): void {
  const message = error instanceof Error ? error.message : String(error);
  console.error(ui.error(message));
}
