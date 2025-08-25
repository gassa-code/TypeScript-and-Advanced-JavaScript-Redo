import { handleCalculationError } from './errorHandler.js';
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
export function calculateDiscount(price, discountPercentage) {
    // Validate inputs
    if (price < 0) {
        throw handleCalculationError('discount calculation', 'Price cannot be negative');
    }
    if (discountPercentage < 0 || discountPercentage > 100) {
        throw handleCalculationError('discount calculation', 'Discount percentage must be between 0 and 100');
    }
    // Calculate discount amount
    const discountAmount = (price * discountPercentage) / 100;
    // Round to 2 decimal places to avoid floating point precision issues
    return Math.round(discountAmount * 100) / 100;
}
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
export function calculateDiscountedPrice(price, discountPercentage) {
    const discountAmount = calculateDiscount(price, discountPercentage);
    return Math.round((price - discountAmount) * 100) / 100;
}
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
export function calculateBulkDiscount(products) {
    return products.map((product, index) => {
        try {
            return calculateDiscount(product.price, product.discountPercentage);
        }
        catch (error) {
            throw handleCalculationError('bulk discount calculation', `Error calculating discount for product at index ${index}: ${error}`);
        }
    });
}
//# sourceMappingURL=discountCalculator.js.map