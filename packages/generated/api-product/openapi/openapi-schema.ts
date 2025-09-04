export interface paths {
    "/api/v1/version": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query?: never;
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Get the version of application. */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": components["schemas"]["VersionInfo"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/categories/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    mainCategoryCode: string;
                    subCategoryCode?: string;
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Get category tree */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": components["schemas"]["CategoryTree"][];
                    };
                };
                /** @description Error */
                default: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": components["schemas"]["ErrorResponse"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/products": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: {
            parameters: {
                query: {
                    categoryCode: string;
                    searchKeyword?: string;
                    /** @description Start from 1 (e.g. 1, 2, 3) */
                    currentPage?: number;
                    pageSize?: 20 | 40 | 60;
                    sortField?: "name" | "price" | "averageRating";
                    sortOrder?: "asc" | "desc";
                };
                header?: never;
                path?: never;
                cookie?: never;
            };
            requestBody?: never;
            responses: {
                /** @description Get product list */
                200: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": components["schemas"]["ProductListResponse"];
                    };
                };
                /** @description Error */
                default: {
                    headers: {
                        [name: string]: unknown;
                    };
                    content: {
                        "application/json": components["schemas"]["ErrorResponse"];
                    };
                };
            };
        };
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** @description Category tree list */
        CategoryTree: {
            /** @example 1 */
            id: number;
            code: string;
            name: string;
            parentCode: string;
            level: number;
            count: number;
            /** @example false */
            defaultOpen?: boolean;
            /** @description Category list */
            children: components["schemas"]["CategoryTree"][];
        };
        ErrorResponse: {
            /** @description Custom error code */
            code: string;
            /** @description Error message */
            message: string;
            /**
             * @description Validation Error. Error object returned by z.treeifyError(), detail: https://zod.dev/error-formatting#ztreeifyerror
             * @example {
             *       "errors": [
             *         "Unrecognized key: \"extraKey\""
             *       ],
             *       "properties": {
             *         "username": {
             *           "errors": [
             *             "Invalid input: expected string, received number"
             *           ]
             *         },
             *         "favoriteNumbers": {
             *           "errors": [],
             *           "items": [
             *             null,
             *             {
             *               "errors": [
             *                 "Invalid input: expected number, received string"
             *               ]
             *             }
             *           ]
             *         }
             *       }
             *     }
             */
            treeifyError?: unknown;
        };
        PaginationResponse: {
            searchKeyword?: string;
            /**
             * @description Start from 1 (e.g. 1, 2, 3)
             * @default 1
             */
            currentPage: number;
            /**
             * @default 20
             * @enum {integer}
             */
            pageSize: 20 | 40 | 60;
            sortField?: string;
            /** @enum {string} */
            sortOrder?: "asc" | "desc";
            totalItem: number;
            totalPage: number;
        };
        ProductListResponse: {
            data: {
                id: number;
                code: string;
                name: string;
                summary: string;
                imageUrl: string;
                brandName: string;
                averageRating: number;
                numberOfReviews: number;
                salesNumberString: string;
                price: string;
            }[];
            pagination: components["schemas"]["PaginationResponse"];
        };
        VersionInfo: {
            /** @example 0.0.0 */
            version: string;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type CategoryTree = components['schemas']['CategoryTree'];
export type ErrorResponse = components['schemas']['ErrorResponse'];
export type PaginationResponse = components['schemas']['PaginationResponse'];
export type ProductListResponse = components['schemas']['ProductListResponse'];
export type VersionInfo = components['schemas']['VersionInfo'];
export type $defs = Record<string, never>;
export type operations = Record<string, never>;
