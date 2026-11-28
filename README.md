<div align="center">
  <h1>Spectra-Langium</h1>
  <p>A <a href="https://langium.org/">Langium</a>-based Language Server, library, and CLI for Spectra GR(1) specifications.</p>

  <p>
    <a href="https://www.npmjs.com/package/@se-buw/spectra-language"><img src="https://img.shields.io/npm/v/@se-buw/spectra-language" alt="npm version"></a>
    <a href="https://play.formal-methods.net/"><img src="https://img.shields.io/website?url=https%3A%2F%2Fplay.formal-methods.net%2F&label=FM%20Playground" alt="FM Playground"></a>
    <a href="https://github.com/se-buw/spectra-langium/issues"><img src="https://img.shields.io/github/issues/se-buw/spectra-langium" alt="GitHub issues"></a>
  </p>
</div>

## Features

- **Spectra GR(1) grammar** with Dwyer pattern support and workspace management.
- **Diagnostics & LSP features**: scope-aware name resolution, validation, and quick-fix code actions.
- **Zero Node.js dependencies** in `@se-buw/spectra-language` — runs in both Node.js and browsers.

## Usage

### Library / Language Server (`@se-buw/spectra-language`)

```bash
npm install @se-buw/spectra-language langium vscode-languageserver
```

```ts
import { EmptyFileSystem } from 'langium';
import { startLanguageServer } from 'langium/lsp';
import { createConnection } from 'vscode-languageserver/browser.js';
import { createSpectraServices } from '@se-buw/spectra-language';

const connection = createConnection(/* reader, writer */);
const { shared } = createSpectraServices({ connection, ...EmptyFileSystem });
startLanguageServer(shared);
```

Language ID is `spectra` (`.spectra`). The TextMate grammar is exported at `@se-buw/spectra-language/syntaxes/spectra.tmLanguage.json`.

### CLI

```bash
node packages/cli/bin/cli.js generate file.spectra
```

## Packages

| Package | Description |
| :--- | :--- |
| [`packages/language`](packages/language) | Core grammar, scoping, validation, code actions, and LSP (`@se-buw/spectra-language`). |
| [`packages/cli`](packages/cli) | CLI for Spectra specifications (`spectra-cli`). |
| [`packages/extension`](packages/extension) | VS Code extension (`vscode-spectra-langium`). |

## Development

Requires **Node.js ≥ 20.10.0** and **npm ≥ 10.2.3**.

```bash
npm install
npm run langium:generate
npm run build
npm test
```

## License

[MIT](packages/language/LICENSE)
