import { calculateDiscount } from './discountCalculator.js';
import { calculateTax, calculatePriceWithTax } from './taxCalculator.js';
import { logError } from './errorHandler.js';
/**
 * Product class representing a product with all its properties and methods
 * Based on the DummyJSON Products API response structure
 */
export class Product {
    // Core product information
    id;
    title;
    description;
    category;
    price;
    discountPercentage;
    rating;
    stock;
    tags;
    brand;
    sku;
    // Physical properties
    weight;
    dimensions;
    // Business information
    warrantyInformation;
    shippingInformation;
    availabilityStatus;
    reviews;
    returnPolicy;
    minimumOrderQuantity;
    // Metadata and images
    meta;
    images;
    thumbnail;
    /**
     * Creates a new Product instance from API data
     * @param data - Product data from the API
     */
    constructor(data) {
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
    /**
     * Displays detailed product information
     * @returns Formatted string with product details
     *
     * @example
     * const product = new Product(productData);
     * console.log(product.displayDetails());
     */
    displayDetails() {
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
    /**
     * Gets the price with discount applied
     * @returns The price after applying the discount
     *
     * @example
     * const discountedPrice = product.getPriceWithDiscount();
     * console.log(`Sale price: $${discountedPrice}`);
     */
    getPriceWithDiscount() {
        try {
            const discountAmount = calculateDiscount(this.price, this.discountPercentage);
            return Math.round((this.price - discountAmount) * 100) / 100;
        }
        catch (error) {
            logError(error, `getPriceWithDiscount for product ${this.id}`);
            throw error;
        }
    }
    /**
     * Gets the discount amount in dollars
     * @returns The discount amount
     *
     * @example
     * const savings = product.getDiscountAmount();
     * console.log(`You save: $${savings}`);
     */
    getDiscountAmount() {
        try {
            return calculateDiscount(this.price, this.discountPercentage);
        }
        catch (error) {
            logError(error, `getDiscountAmount for product ${this.id}`);
            throw error;
        }
    }
    /**
     * Gets the tax amount based on the product's category
     * @returns The tax amount
     *
     * @example
     * const tax = product.getTaxAmount();
     * console.log(`Tax: $${tax}`);
     */
    getTaxAmount() {
        try {
            const discountedPrice = this.getPriceWithDiscount();
            return calculateTax(discountedPrice, this.category);
        }
        catch (error) {
            logError(error, `getTaxAmount for product ${this.id}`);
            throw error;
        }
    }
    /**
     * Gets the final price including tax (after discount)
     * @returns The final price with tax
     *
     * @example
     * const total = product.getFinalPriceWithTax();
     * console.log(`Total: $${total}`);
     */
    getFinalPriceWithTax() {
        try {
            const discountedPrice = this.getPriceWithDiscount();
            return calculatePriceWithTax(discountedPrice, this.category);
        }
        catch (error) {
            logError(error, `getFinalPriceWithTax for product ${this.id}`);
            throw error;
        }
    }
    /**
     * Calculates the average rating from reviews
     * @returns The average review rating
     */
    getAverageReviewRating() {
        if (this.reviews.length === 0) {
            return this.rating; // Fallback to the main rating if no reviews
        }
        const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
        return sum / this.reviews.length;
    }
    /**
     * Checks if the product is in stock
     * @returns True if product is available
     */
    isInStock() {
        return this.stock > 0 && this.availabilityStatus.toLowerCase().includes('stock');
    }
    /**
     * Checks if the product is on sale (has a discount)
     * @returns True if product has a discount
     */
    isOnSale() {
        return this.discountPercentage > 0;
    }
    /**
     * Gets a summary of the product for listings
     * @returns Brief product summary
     *
     * @example
     * const summary = product.getSummary();
     * console.log(summary);
     */
    getSummary() {
        const finalPrice = this.getFinalPriceWithTax();
        const onSale = this.isOnSale();
        const inStock = this.isInStock();
        return `${this.title} by ${this.brand} - $${finalPrice.toFixed(2)}${onSale ? ` (${this.discountPercentage}% off!)` : ''} | ${inStock ? '✅ In Stock' : '❌ Out of Stock'} | ⭐ ${this.rating}/5`;
    }
    /**
     * Gets the most recent review
     * @returns The most recent review or null if no reviews
     */
    getLatestReview() {
        if (this.reviews.length === 0)
            return null;
        return this.reviews.reduce((latest, current) => {
            return new Date(current.date) > new Date(latest.date) ? current : latest;
        });
    }
    /**
     * Calculates the potential savings percentage including tax benefits
     * @returns The total savings percentage
     */
    getTotalSavingsPercentage() {
        try {
            const originalPriceWithTax = calculatePriceWithTax(this.price, this.category);
            const finalPriceWithTax = this.getFinalPriceWithTax();
            const savings = originalPriceWithTax - finalPriceWithTax;
            return Math.round((savings / originalPriceWithTax) * 100 * 100) / 100;
        }
        catch (error) {
            logError(error, `getTotalSavingsPercentage for product ${this.id}`);
            return 0;
        }
    }
}
//# sourceMappingURL=Product.js.map