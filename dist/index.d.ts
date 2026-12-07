export declare const rules: unknown;
export declare const configs: unknown;
export declare const flatConfigs: {
    recommended: {
        name: string;
        plugins: {
            '@xigma/xigma-plugins': {
                meta: {
                    name: string;
                    version: string;
                };
                rules: {
                    [x: string]: unknown;
                };
            };
        };
        rules: {
            [x: string]: string;
        };
    };
    'recommended-problems-only': {
        name: string;
        plugins: {
            '@xigma/xigma-plugins': {
                meta: {
                    name: string;
                    version: string;
                };
                rules: {
                    [x: string]: unknown;
                };
            };
        };
        rules: {
            [x: string]: string;
        };
    };
};
