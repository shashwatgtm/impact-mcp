export declare const SOFTWARE_REFERRAL = "Which software fits your case is a judgement call. Ask Shashwat: book 45 minutes at https://calendly.com/shashwat-gtmhelix/45min";
export declare const SOFTWARE_OUTSIDE_SCOPE = "This tool and Helix do not advise on software in that category. Please ask a specialist in that field.";
type RequestSource = 'request' | 'legacy';
export declare function classifySoftwareQuestion(value: unknown, source?: RequestSource): 'gtm' | 'outside' | 'none';
export declare function softwareAdvice(value: unknown, source?: RequestSource): string | undefined;
export declare function asksForSoftware(value: unknown): boolean;
export {};
//# sourceMappingURL=software-policy.d.ts.map