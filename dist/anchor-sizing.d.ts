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
export type AcvReading = {
    value: number | null;
    issue: string;
};
/** One annual amount in US dollars, or a plain reason why the deal size was not used. Ranges are refused earlier. */
export declare function readAcv(text: string): AcvReading;
export {};
//# sourceMappingURL=anchor-sizing.d.ts.map