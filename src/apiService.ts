import type { 
  ProductData, 
  ProductsResponse, 
  CategoryData 
} from './types.js';
import { 
  handleNetworkError, 
  handleAPIError, 
  handleProductNotFound, 
  handleInvalidCategory,
  logError 
} from './errorHandler.js';

// Base URL for DummyJSON API
const BASE_URL = 'https://dummyjson.com';

/**
 * Generic fetch wrapper with error handling
 * @param url - The URL to fetch
 * @param options - Fetch options
 * @returns Promise resolving to the response data
 */
async function fetchWithErrorHandling<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw handleAPIError(
        response.status, 
        `HTTP ${response.status}: ${response.statusText}`,
        `fetching ${url}`
      );
    }

    const data = await response.json();
    return data as T;
  } catch (error) {
    if (error instanceof TypeError) {
      // Network errors typically throw TypeError
      throw handleNetworkError(error, `fetching ${url}`);
    }
    throw error; // Re-throw API errors and other known errors
  }
}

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
export async function getAllProducts(
  limit: number = 30,
  skip: number = 0,
  select?: string
): Promise<ProductsResponse> {
  try {
    const params = new URLSearchParams();
    if (limit > 0) params.append('limit', limit.toString());
    if (skip > 0) params.append('skip', skip.toString());
    if (select) params.append('select', select);
    
    const url = `${BASE_URL}/products${params.toString() ? '?' + params.toString() : ''}`;
    return await fetchWithErrorHandling<ProductsResponse>(url);
  } catch (error) {
    logError(error, 'getAllProducts');
    throw error;
  }
}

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
export async function getProductById(productId: number): Promise<ProductData> {
  try {
    const url = `${BASE_URL}/products/${productId}`;
    return await fetchWithErrorHandling<ProductData>(url);
  } catch (error) {
    // Convert 404 API errors to ProductNotFound errors
    if (error instanceof Error && error.message.includes('404')) {
      throw handleProductNotFound(productId);
    }
    logError(error, `getProductById(${productId})`);
    throw error;
  }
}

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
export async function searchProducts(
  query: string,
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> {
  try {
    const params = new URLSearchParams();
    params.append('q', query);
    if (limit > 0) params.append('limit', limit.toString());
    if (skip > 0) params.append('skip', skip.toString());
    
    const url = `${BASE_URL}/products/search?${params.toString()}`;
    return await fetchWithErrorHandling<ProductsResponse>(url);
  } catch (error) {
    logError(error, `searchProducts("${query}")`);
    throw error;
  }
}

/**
 * Fetches all available product categories
 * @returns Promise resolving to array of category data
 * 
 * @example
 * const categories = await getProductCategories();
 * categories.forEach(cat => console.log(`${cat.name} (${cat.slug})`));
 */
export async function getProductCategories(): Promise<CategoryData[]> {
  try {
    const url = `${BASE_URL}/products/categories`;
    return await fetchWithErrorHandling<CategoryData[]>(url);
  } catch (error) {
    logError(error, 'getProductCategories');
    throw error;
  }
}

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
export async function getProductsByCategory(
  category: string,
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> {
  try {
    const params = new URLSearchParams();
    if (limit > 0) params.append('limit', limit.toString());
    if (skip > 0) params.append('skip', skip.toString());
    
    const url = `${BASE_URL}/products/category/${category}${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetchWithErrorHandling<ProductsResponse>(url);
    
    // If no products found, it might be an invalid category
    if (response.total === 0) {
      throw handleInvalidCategory(category);
    }
    
    return response;
  } catch (error) {
    // Convert 404 errors to invalid category errors
    if (error instanceof Error && error.message.includes('404')) {
      throw handleInvalidCategory(category);
    }
    logError(error, `getProductsByCategory("${category}")`);
    throw error;
  }
}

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
export async function getSortedProducts(
  sortBy: string,
  order: 'asc' | 'desc' = 'asc',
  limit: number = 30,
  skip: number = 0
): Promise<ProductsResponse> {
  try {
    const params = new URLSearchParams();
    params.append('sortBy', sortBy);
    params.append('order', order);
    if (limit > 0) params.append('limit', limit.toString());
    if (skip > 0) params.append('skip', skip.toString());
    
    const url = `${BASE_URL}/products?${params.toString()}`;
    return await fetchWithErrorHandling<ProductsResponse>(url);
  } catch (error) {
    logError(error, `getSortedProducts("${sortBy}", "${order}")`);
    throw error;
  }
}
