// import type { ValidationAcceptor, ValidationChecks } from 'langium';
// import type { SpectraAstType } from './generated/ast.js';
import type { SpectraServices } from './spectra-module.js';

/**
 * Register custom validation checks.
 */
export function registerValidationChecks(services: SpectraServices) {
    // const registry = services.validation.ValidationRegistry;
    // const validator = services.validation.SpectraValidator;
    // const checks: ValidationChecks<SpectraAstType> = {
    //     Person: validator.checkPersonStartsWithCapital
    // };
    // registry.register(checks, validator);
}

/**
 * Implementation of custom validations.
 */
export class SpectraValidator {

    // checkPersonStartsWithCapital(person: Person, accept: ValidationAcceptor): void {
    //     if (person.name) {
    //         const firstChar = person.name.substring(0, 1);
    //         if (firstChar.toUpperCase() !== firstChar) {
    //             accept('warning', 'Person name should start with a capital.', { node: person, property: 'name' });
    //         }
    //     }
    // }

}
