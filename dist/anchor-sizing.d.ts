type Count = {
    name: string;
    count: number;
};
export declare function parseCountLines(value: unknown): Count[];
export type Allocation = {
    named: Map<string, number>;
    recommendedOnly: number | null;
    unread: string[];
    note: string;
};
export declare function allocateCounts(value: string | undefined, segments: string[]): Allocation;
export declare function readAmount(text: string): {
    value: null;
    prefix: string;
    label: string;
    ambiguous: boolean;
} | {
    value: number;
    prefix: string;
    label: string;
    ambiguous: boolean;
};
export type AcvReading = ReturnType<typeof readAmount> & {
    issue: string;
};
/** Market sizing needs one annual amount. Never infer a contract period or exchange rate. */
export declare function readAcv(text: string): AcvReading;
export {};
//# sourceMappingURL=anchor-sizing.d.ts.map