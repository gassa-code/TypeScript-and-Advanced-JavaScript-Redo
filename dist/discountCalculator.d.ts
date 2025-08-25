/**
 * Calculates the discount amount for a product
 * @param price - The original price of the product
 * @param discountPercentage - The discount percentage (0-100)
 * @returns The discount amount in dollars
 * @throws AppError if calculation parameters are invalid
 *
 * @example
 * const discountAmount = calculateDiscount(100, 10); // Returns 10
 */
export declare function calculateDiscount(price: number, discountPercentage: number): number;
/**
 * Calculates the final price after applying discount
 * @param price - The original price of the product
 * @param discountPercentage - The discount percentage (0-100)
 * @returns The final price after discount
 * @throws AppError if calculation parameters are invalid
 *
 * @example
 * const finalPrice = calculateDiscountedPrice(100, 10); // Returns 90
 */
export declare function calculateDiscountedPrice(price: number, discountPercentage: number): number;
/**
 * Calculates discount amount for multiple products
 * @param products - Array of objects with price and discountPercentage
 * @returns Array of discount amounts
 * @throws AppError if any product has invalid parameters
 *
 * @example
 * const discounts = calculateBulkDiscount([
 *   { price: 100, discountPercentage: 10 },
 *   { price: 50, discountPercentage: 20 }
 * ]); // Returns [10, 10]
 */
export declare function calculateBulkDiscount(products: Array<{
    price: number;
    discountPercentage: number;
}>): number[];
//# sourceMappingURL=discountCalculator.d.ts.map