/**
 * Calculates the tax amount for a product based on its category
 * @param price - The price of the product (after discount if applicable)
 * @param category - The product category
 * @returns The tax amount in dollars
 * @throws AppError if calculation parameters are invalid
 *
 * @example
 * const taxAmount = calculateTax(100, 'beauty'); // Returns 4.75
 * const groceryTax = calculateTax(100, 'groceries'); // Returns 3.00
 */
export declare function calculateTax(price: number, category: string): number;
/**
 * Calculates the total price including tax
 * @param price - The original price (before tax)
 * @param category - The product category
 * @returns The total price including tax
 * @throws AppError if calculation parameters are invalid
 *
 * @example
 * const totalPrice = calculatePriceWithTax(100, 'beauty'); // Returns 104.75
 * const groceryTotal = calculatePriceWithTax(100, 'groceries'); // Returns 103.00
 */
export declare function calculatePriceWithTax(price: number, category: string): number;
/**
 * Gets the tax rate for a specific category
 * @param category - The product category
 * @returns The tax rate as a percentage
 *
 * @example
 * const beautyTaxRate = getTaxRateForCategory('beauty'); // Returns 4.75
 * const groceryTaxRate = getTaxRateForCategory('groceries'); // Returns 3
 */
export declare function getTaxRateForCategory(category: string): number;
/**
 * Calculates tax for multiple products
 * @param products - Array of objects with price and category
 * @returns Array of tax amounts
 * @throws AppError if any product has invalid parameters
 *
 * @example
 * const taxes = calculateBulkTax([
 *   { price: 100, category: 'beauty' },
 *   { price: 50, category: 'groceries' }
 * ]); // Returns [4.75, 1.50]
 */
export declare function calculateBulkTax(products: Array<{
    price: number;
    category: string;
}>): number[];
//# sourceMappingURL=taxCalculator.d.ts.map