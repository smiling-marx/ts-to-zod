import ts from "typescript";
/**
 * Type hint zod to deal with recursive types.
 *
 * https://github.com/colinhacks/zod/tree/v3#recursive-types
 *
 * The type is asserted rather than annotated: `z.ZodSchema<T>` alone erases the
 * discriminator metadata (`_zod.propValues`) that `z.discriminatedUnion`
 * requires from its options, but not every widened schema is discriminable
 * (intersections are not), so an annotation would not typecheck.
 */
export declare function transformRecursiveSchema(
  zodImportValue: string,
  zodStatement: ts.VariableStatement,
  typeName: string
): ts.VariableStatement;
