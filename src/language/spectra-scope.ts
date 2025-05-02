import { AstNode, GenericAstNode, DefaultScopeComputation, LangiumCoreServices, LangiumDocument, PrecomputedScopes, } from "langium";
// import { Model } from "./generated/ast.js";

export class SpectraScopeComputation extends DefaultScopeComputation {
    services: any;
    constructor(services: LangiumCoreServices) {
        super(services);
    }

    protected override async processNode(node: AstNode, document: LangiumDocument, scopes: PrecomputedScopes): Promise<void> {
        const container = node.$container;
        if (container) {
            const name = this.nameProvider.getName(node);
            if (name) {
                const description = this.descriptions.createDescription(node, name, document);

                // Expose visibility to it's own container and with that to it's siblings
                scopes.add(container, description);

                // Increase visibility to an additional higher level
                // because properties with multiplicities introduce additional nesting that results in shadowing sibling elements
                if (container.$container && node.$containerProperty) {
                    const value = (node.$container as GenericAstNode)[node.$containerProperty as string];
                    if (Array.isArray(value)) scopes.add(container.$container, description);
                }
            }
        }

        const typeDefNode = node as GenericAstNode;
        if (typeDefNode.const) {
            const constants = Array.isArray(typeDefNode.const) ? typeDefNode.const : [];
            for (const constant of constants) {
                const constantName = this.nameProvider.getName(constant);
                if (constantName) {
                    const constantDescription = this.descriptions.createDescription(constant, constantName, document);
                    scopes.add(document.parseResult.value, constantDescription); // Add to the global scope
                }
            }
        }

        // TODO: Export imports
        // if ((node as Model).imports) {
        //     for (const importNode of (node as Model).imports) {
        //         if (importNode.$type === 'Import') {
        //             console.log('Importing from:', importNode.importURI);
        //             const importedDoc = await this.services.shared.workspace.LangiumDocuments.getOrCreateDocument(importNode.importURI);
        //             const exported = await this.services.references.ScopeComputation.computeExports(importedDoc);
        //             console.log('Exported from import:', exported.map((e: { name: any; }) => e.name));
        //             for (const desc of exported) {
        //                 scopes.add(document.parseResult.value, desc);
        //             }
        //         }
        //     }
        // }
    }

    // override async computeExports(document: LangiumDocument<AstNode>): Promise<AstNodeDescription[]> {
    //     const model = document.parseResult.value as Model;
    //     const result: AstNodeDescription[] = [];
    //     // Export all top-level declarations (patterns, predicates, etc.)
    //     for (const decl of model.elements ?? []) {
    //         const name = this.nameProvider.getName(decl);
    //         if (name) {
    //             result.push(this.descriptions.createDescription(decl, name, document));
    //         }
    //     }
    //     console.log(`Exported declarations from ${document.uri.toString()}:`, result.map(desc => desc.name));
    //     console.log(document.uri.toString());
    //     return result;
    // }
}

