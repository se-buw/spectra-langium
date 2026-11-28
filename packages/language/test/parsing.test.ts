import { beforeAll, describe, expect, test } from "vitest";
import { EmptyFileSystem } from "langium";
import { parseHelper } from "langium/test";
import type { Model } from "@se-buw/spectra-language";
import { createSpectraServices } from "@se-buw/spectra-language";

let services: ReturnType<typeof createSpectraServices>;
let parse:    ReturnType<typeof parseHelper<Model>>;

beforeAll(async () => {
    services = createSpectraServices(EmptyFileSystem);
    parse = parseHelper<Model>(services.Spectra);
});

describe('Parsing tests', () => {

    test('Parse empty model', async () => {
        const document = await parse(`
            spec mySpec
            sysvar boolean v;
        `);
        expect(document.parseResult.lexerErrors).toHaveLength(0);
        expect(document.parseResult.parserErrors).toHaveLength(0);
    });

});
