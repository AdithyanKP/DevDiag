# DevDiag

A developer-focused Node.js CLI for diagnosing local development environment issues.

This project is intentionally being built milestone by milestone. Milestone 1 sets up the publishable TypeScript CLI foundation. Diagnostics are not implemented yet.

## Requirements

- Node.js 22 or newer
- npm

## Local Development

Install dependencies:

```sh
npm install
```

Run the CLI directly from TypeScript:

```sh
npm run dev -- --help
```

Build the CLI:

```sh
npm run build
```

Run the compiled CLI:

```sh
node dist/cli.js --help
```

Link it locally as a real command:

```sh
npm link
devdiag-doctor --help
```

## Publishing

Before publishing, verify the package contents:

```sh
npm pack --dry-run
```

Publish when ready:

```sh
npm publish
```
