/** The name before the first verb ("Brightline is a payroll platform ..." gives "Brightline"); empty when the text opens with no name. */
export declare function nameBeforeVerb(text: string): string;
/** The whole text when it fits, else its first sentence, else the longest complete clause of that sentence; empty when none fits. */
export declare function firstClause(text: string, max?: number): string;
//# sourceMappingURL=first-words.d.ts.map