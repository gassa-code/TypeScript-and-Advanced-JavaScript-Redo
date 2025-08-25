import { handleCalculationError } from './errorHandler.js';

// Default tax rates
const DEFAULT_TAX_RATE = 4.75; // 4.75% for most products
const GROCERY_TAX_RATE = 3.0;  // 3% for groceries

/**
 * Determines the tax rate based on product category
 * @param category - The product category
 * @returns The applicable tax rate as a percentage
 */
function getTaxRate(category: string): number {
  // Normalize category to lowercase for comparison
  const normalizedCategory = category.toLowerCase().trim();
  
  // Apply special tax rate for groceries
  if (normalizedCategory === 'groceries') {
    return GROCERY_TAX_RATE;
  }
  
  // Apply default tax rate for all other categories
  return DEFAULT_TAX_RATE;
}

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
export function calculateTax(price: number, category: string): number {
  // Validate inputs
  if (price < 0) {
    throw handleCalculationError('tax calculation', 'Price cannot be negative');
  }
  
  if (!category || category.trim().length === 0) {
    throw handleCalculationError('tax calculation', 'Category cannot be empty');
  }

  // Get appropriate tax rate for the category
  const taxRate = getTaxRate(category);
  
  // Calculate tax amount
  const taxAmount = (price * taxRate) / 100;
  
  // Round to 2 decimal places to avoid floating point precision issues
  return Math.round(taxAmount * 100) / 100;
}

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
export function calculatePriceWithTax(price: number, category: string): number {
  const taxAmount = calculateTax(price, category);
  return Math.round((price + taxAmount) * 100) / 100;
}

/**
 * Gets the tax rate for a specific category
 * @param category - The product category
 * @returns The tax rate as a percentage
 * 
 * @example
 * const beautyTaxRate = getTaxRateForCategory('beauty'); // Returns 4.75
 * const groceryTaxRate = getTaxRateForCategory('groceries'); // Returns 3
 */
export function getTaxRateForCategory(category: string): number {
  return getTaxRate(category);
}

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
export function calculateBulkTax(
  products: Array<{ price: number; category: string }>
): number[] {
  return products.map((product, index) => {
    try {
      return calculateTax(product.price, product.category);
    } catch (error) {
      throw handleCalculationError(
        'bulk tax calculation', 
        `Error calculating tax for product at index ${index}: ${error}`
      );
    }
  });
}
