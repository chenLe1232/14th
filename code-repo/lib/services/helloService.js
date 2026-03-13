export function getHelloPayload() {
  return {
    message: 'Hello from Next.js API service!',
    framework: 'Next.js',
    packageManager: 'pnpm',
    timestamp: new Date().toISOString()
  };
}
