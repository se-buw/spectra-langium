# @se-buw/spectra-language

Langium-based language server, parser, and validator for Spectra GR(1) specifications. It has no Node.js dependencies and runs in both Node.js and browsers.

## Installation

```bash
npm install @se-buw/spectra-language langium vscode-languageserver
```

## Usage

```ts
import { createSpectraServices } from "@se-buw/spectra-language";
const { shared, Spectra } = createSpectraServices({
  connection,
  ...fileSystem,
});
```

The TextMate grammar is also exported at `@se-buw/spectra-language/syntaxes/spectra.tmLanguage.json`.

See the [repository README](https://github.com/se-buw/spectra-langium#readme) for features and architecture.

## License

This LSP implementation is licensed under the MIT License. See [LICENSE](LICENSE) for more information.

For SPECTRA itself, see the [spectra-synt License](https://github.com/SpectraSynthesizer/spectra-synt/blob/master/LICENSE)
