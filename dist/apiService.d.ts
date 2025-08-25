import type { ProductData, ProductsResponse, CategoryData } from './types.js';
/**
 * Fetches all products with optional pagination
 * @param limit - Number of products to fetch (default: 30, use 0 for all)
 * @param skip - Number of products to skip (default: 0)
 * @param select - Comma-separated fields to select
 * @returns Promise resolving to products response
 *
 * @example
 * const response = await getAllProducts(10, 0);
 * console.log(`Found ${response.total} products, showing ${response.products.length}`);
 */
export declare function getAllProducts(limit?: number, skip?: number, select?: string): Promise<ProductsResponse>;
/**
 * Fetches a single product by ID
 * @param productId - The ID of the product to fetch
 * @returns Promise resolving to product data
 * @throws AppError if product not found or other errors occur
 *
 * @example
 * const product = await getProductById(1);
 * console.log(`Product: ${product.title} - $${product.price}`);
 */
export declare function getProductById(productId: number): Promise<ProductData>;
/**
 * Searches products by query term
 * @param query - Search term
 * @param limit - Number of results to return
 * @param skip - Number of results to skip
 * @returns Promise resolving to products response
 *
 * @example
 * const results = await searchProducts('iphone');
 * console.log(`Found ${results.total} products matching "iphone"`);
 */
export declare function searchProducts(query: string, limit?: number, skip?: number): Promise<ProductsResponse>;
/**
 * Fetches all available product categories
 * @returns Promise resolving to array of category data
 *
 * @example
 * const categories = await getProductCategories();
 * categories.forEach(cat => console.log(`${cat.name} (${cat.slug})`));
 */
export declare function getProductCategories(): Promise<CategoryData[]>;
/**
 * Fetches products by category
 * @param category - The category slug
 * @param limit - Number of products to return
 * @param skip - Number of products to skip
 * @returns Promise resolving to products response
 * @throws AppError if category is invalid
 *
 * @example
 * const smartphones = await getProductsByCategory('smartphones');
 * console.log(`Found ${smartphones.total} smartphones`);
 */
export declare function getProductsByCategory(category: string, limit?: number, skip?: number): Promise<ProductsResponse>;
/**
 * Fetches products with sorting
 * @param sortBy - Field to sort by
 * @param order - Sort order ('asc' or 'desc')
 * @param limit - Number of products to return
 * @param skip - Number of products to skip
 * @returns Promise resolving to sorted products response
 *
 * @example
 * const expensiveFirst = await getSortedProducts('price', 'desc', 10);
 * console.log('Most expensive products:', expensiveFirst.products.map(p => p.title));
 */
export declare function getSortedProducts(sortBy: string, order?: 'asc' | 'desc', limit?: number, skip?: number): Promise<ProductsResponse>;
//# sourceMappingURL=apiService.d.ts.map