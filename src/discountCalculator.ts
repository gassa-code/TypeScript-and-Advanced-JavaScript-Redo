import { handleCalculationError } from './errorHandler.js';


export function calculateDiscount(price: number, discountPercentage: number): number {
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


export function calculateDiscountedPrice(price: number, discountPercentage: number): number {
  const discountAmount = calculateDiscount(price, discountPercentage);
  return Math.round((price - discountAmount) * 100) / 100;
}


export function calculateBulkDiscount(
  products: Array<{ price: number; discountPercentage: number }>
): number[] {
  return products.map((product, index) => {
    try {
      return calculateDiscount(product.price, product.discountPercentage);
    } catch (error) {
      throw handleCalculationError(
        'bulk discount calculation', 
        `Error calculating discount for product at index ${index}: ${error}`
      );
    }
  });
}
