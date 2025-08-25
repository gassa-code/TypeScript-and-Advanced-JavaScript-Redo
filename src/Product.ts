import type { ProductData } from './types.js';
import { calculateDiscount } from './discountCalculator.js';
import { calculateTax, calculatePriceWithTax } from './taxCalculator.js';
import { logError } from './errorHandler.js';


export class Product {
  // Core product information
  public readonly id: number;
  public readonly title: string;
  public readonly description: string;
  public readonly category: string;
  public readonly price: number;
  public readonly discountPercentage: number;
  public readonly rating: number;
  public readonly stock: number;
  public readonly tags: string[];
  public readonly brand: string;
  public readonly sku: string;
  
  // Physical properties
  public readonly weight: number;
  public readonly dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  
  // Business information
  public readonly warrantyInformation: string;
  public readonly shippingInformation: string;
  public readonly availabilityStatus: string;
  public readonly reviews: Array<{
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }>;
  public readonly returnPolicy: string;
  public readonly minimumOrderQuantity: number;
  
  // Metadata and images
  public readonly meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
  };
  public readonly images: string[];
  public readonly thumbnail: string;

  
  constructor(data: ProductData) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.category = data.category;
    this.price = data.price;
    this.discountPercentage = data.discountPercentage;
    this.rating = data.rating;
    this.stock = data.stock;
    this.tags = data.tags ? [...data.tags] : []; // Handle missing tags
    this.brand = data.brand || 'Unknown Brand'; // Handle missing brand
    this.sku = data.sku;
    this.weight = data.weight;
    this.dimensions = data.dimensions ? { ...data.dimensions } : { width: 0, height: 0, depth: 0 };
    this.warrantyInformation = data.warrantyInformation;
    this.shippingInformation = data.shippingInformation;
    this.availabilityStatus = data.availabilityStatus;
    this.reviews = data.reviews ? data.reviews.map(review => ({ ...review })) : []; // Handle missing reviews
    this.returnPolicy = data.returnPolicy;
    this.minimumOrderQuantity = data.minimumOrderQuantity;
    this.meta = data.meta ? { ...data.meta } : { createdAt: '', updatedAt: '', barcode: '', qrCode: '' };
    this.images = data.images ? [...data.images] : []; // Handle missing images
    this.thumbnail = data.thumbnail || '';
  }

  
  displayDetails(): string {
    const discountAmount = this.getDiscountAmount();
    const discountedPrice = this.getPriceWithDiscount();
    const taxAmount = this.getTaxAmount();
    const finalPrice = this.getFinalPriceWithTax();
    const averageRating = this.getAverageReviewRating();

    return `
╔══════════════════════════════════════════════════════════════════════════════════
║ PRODUCT DETAILS
╠══════════════════════════════════════════════════════════════════════════════════
║ ID: ${this.id}
║ Title: ${this.title}
║ Brand: ${this.brand}
║ Category: ${this.category}
║ SKU: ${this.sku}
╠══════════════════════════════════════════════════════════════════════════════════
║ DESCRIPTION
╠══════════════════════════════════════════════════════════════════════════════════
║ ${this.description}
╠══════════════════════════════════════════════════════════════════════════════════
║ PRICING & DISCOUNTS
╠══════════════════════════════════════════════════════════════════════════════════
║ Original Price: $${this.price.toFixed(2)}
║ Discount: ${this.discountPercentage}% (-$${discountAmount.toFixed(2)})
║ Price After Discount: $${discountedPrice.toFixed(2)}
║ Tax Amount: $${taxAmount.toFixed(2)} (${this.category === 'groceries' ? '3%' : '4.75%'})
║ Final Price (with tax): $${finalPrice.toFixed(2)}
╠══════════════════════════════════════════════════════════════════════════════════
║ INVENTORY & RATINGS
╠══════════════════════════════════════════════════════════════════════════════════
║ Stock: ${this.stock} units
║ Availability: ${this.availabilityStatus}
║ Minimum Order Quantity: ${this.minimumOrderQuantity}
║ Rating: ${this.rating}/5 (${averageRating.toFixed(1)}/5 from ${this.reviews.length} reviews)
╠══════════════════════════════════════════════════════════════════════════════════
║ PHYSICAL PROPERTIES
╠══════════════════════════════════════════════════════════════════════════════════
║ Weight: ${this.weight} units
║ Dimensions: ${this.dimensions.width}×${this.dimensions.height}×${this.dimensions.depth}
╠══════════════════════════════════════════════════════════════════════════════════
║ POLICIES & INFO
╠══════════════════════════════════════════════════════════════════════════════════
║ Warranty: ${this.warrantyInformation}
║ Shipping: ${this.shippingInformation}
║ Return Policy: ${this.returnPolicy}
║ Tags: ${this.tags.join(', ')}
╚══════════════════════════════════════════════════════════════════════════════════
    `.trim();
  }

  
  getPriceWithDiscount(): number {
    try {
      const discountAmount = calculateDiscount(this.price, this.discountPercentage);
      return Math.round((this.price - discountAmount) * 100) / 100;
    } catch (error) {
      logError(error, `getPriceWithDiscount for product ${this.id}`);
      throw error;
    }
  }

  
  getDiscountAmount(): number {
    try {
      return calculateDiscount(this.price, this.discountPercentage);
    } catch (error) {
      logError(error, `getDiscountAmount for product ${this.id}`);
      throw error;
    }
  }

  
  getTaxAmount(): number {
    try {
      const discountedPrice = this.getPriceWithDiscount();
      return calculateTax(discountedPrice, this.category);
    } catch (error) {
      logError(error, `getTaxAmount for product ${this.id}`);
      throw error;
    }
  }

  
  getFinalPriceWithTax(): number {
    try {
      const discountedPrice = this.getPriceWithDiscount();
      return calculatePriceWithTax(discountedPrice, this.category);
    } catch (error) {
      logError(error, `getFinalPriceWithTax for product ${this.id}`);
      throw error;
    }
  }

  
  getAverageReviewRating(): number {
    if (this.reviews.length === 0) {
      return this.rating; // Fallback to the main rating if no reviews
    }

    const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / this.reviews.length;
  }

  
  isInStock(): boolean {
    return this.stock > 0 && this.availabilityStatus.toLowerCase().includes('stock');
  }

 
  isOnSale(): boolean {
    return this.discountPercentage > 0;
  }

  
  getSummary(): string {
    const finalPrice = this.getFinalPriceWithTax();
    const onSale = this.isOnSale();
    const inStock = this.isInStock();

    return `${this.title} by ${this.brand} - $${finalPrice.toFixed(2)}${
      onSale ? ` (${this.discountPercentage}% off!)` : ''
    } | ${inStock ? '✅ In Stock' : '❌ Out of Stock'} | ⭐ ${this.rating}/5`;
  }

  
  getLatestReview(): typeof this.reviews[0] | null {
    if (this.reviews.length === 0) return null;

    return this.reviews.reduce((latest, current) => {
      return new Date(current.date) > new Date(latest.date) ? current : latest;
    });
  }

  
  getTotalSavingsPercentage(): number {
    try {
      const originalPriceWithTax = calculatePriceWithTax(this.price, this.category);
      const finalPriceWithTax = this.getFinalPriceWithTax();
      const savings = originalPriceWithTax - finalPriceWithTax;
      
      return Math.round((savings / originalPriceWithTax) * 100 * 100) / 100;
    } catch (error) {
      logError(error, `getTotalSavingsPercentage for product ${this.id}`);
      return 0;
    }
  }
}
